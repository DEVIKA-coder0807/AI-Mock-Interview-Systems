import cloudinary from '../config/cloudinary.js';
import Resume from '../models/Resume.js';
import { ApiError } from '../utils/apiResponse.js';
import aiService from './aiService.js';
import { inflateRawSync } from 'node:zlib';

const normalizeWhitespace = (value) => value.replace(/\s+/g, ' ').trim();

const decodeXmlEntities = (value) =>
  value
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&apos;/g, "'");

const extractPdfText = (buffer) => {
  const raw = buffer.toString('latin1');
  const literalText = [...raw.matchAll(/\(([^()]|\\[\\nrtbf()]|\\\r?\n)*\)/g)]
    .map((match) => match[0].slice(1, -1).replace(/\\([\\nrtbf()])/g, ' ').replace(/\\\r?\n/g, ' '))
    .join(' ');
  const hexText = [...raw.matchAll(/<([0-9A-Fa-f\s]{8,})>/g)]
    .map((match) => {
      const hex = match[1].replace(/\s+/g, '');
      let text = '';
      for (let index = 0; index < hex.length - 1; index += 2) {
        const code = Number.parseInt(hex.slice(index, index + 2), 16);
        if (code >= 32 && code <= 126) text += String.fromCharCode(code);
      }
      return text;
    })
    .join(' ');

  return normalizeWhitespace(`${literalText} ${hexText}`);
};

const findZipEntry = (buffer, entryName) => {
  const signature = 0x04034b50;
  let offset = 0;

  while (offset < buffer.length - 30) {
    if (buffer.readUInt32LE(offset) !== signature) {
      offset += 1;
      continue;
    }

    const compressionMethod = buffer.readUInt16LE(offset + 8);
    const compressedSize = buffer.readUInt32LE(offset + 18);
    const fileNameLength = buffer.readUInt16LE(offset + 26);
    const extraFieldLength = buffer.readUInt16LE(offset + 28);
    const fileNameStart = offset + 30;
    const fileName = buffer.toString('utf8', fileNameStart, fileNameStart + fileNameLength);
    const dataStart = fileNameStart + fileNameLength + extraFieldLength;
    const dataEnd = dataStart + compressedSize;

    if (fileName === entryName) {
      const compressed = buffer.subarray(dataStart, dataEnd);
      if (compressionMethod === 0) return compressed;
      if (compressionMethod === 8) {
        return inflateRawSync(compressed);
      }
      throw new ApiError(400, 'Unsupported DOCX compression format');
    }

    offset = dataEnd;
  }

  return null;
};

const extractDocxText = (buffer) => {
  const documentXml = findZipEntry(buffer, 'word/document.xml');
  if (!documentXml) {
    throw new ApiError(400, 'Unable to read DOCX resume content');
  }

  const xml = documentXml.toString('utf8');
  const text = [...xml.matchAll(/<w:t[^>]*>([\s\S]*?)<\/w:t>/g)]
    .map((match) => decodeXmlEntities(match[1]))
    .join(' ');

  return normalizeWhitespace(text);
};

const extractResumeText = (file) => {
  const isDocx =
    file.mimetype === 'application/vnd.openxmlformats-officedocument.wordprocessingml.document' ||
    /\.docx$/i.test(file.originalname || '');

  const text = isDocx ? extractDocxText(file.buffer) : extractPdfText(file.buffer);
  if (!text || text.length < 80) {
    throw new ApiError(400, 'Unable to extract enough readable text from this resume');
  }
  return text;
};

const uploadResume = async (userId, file, targetRole = '') => {
  if (!file || !file.buffer) {
    throw new ApiError(400, 'A valid PDF or DOCX resume file is required');
  }

  const resumeText = extractResumeText(file);
  const analysis = await aiService.analyzeResume({ resumeText, targetRole });

  const uploadResult = await new Promise((resolve, reject) => {
    const uploadStream = cloudinary.uploader.upload_stream(
      { resource_type: 'raw', folder: 'ai-mock-interview/resumes' },
      (error, result) => {
        if (error) return reject(error);
        resolve(result);
      }
    );

    uploadStream.end(file.buffer);
  });

  const resume = await Resume.create({
    userId,
    resumeUrl: uploadResult.secure_url,
    originalFileName: file.originalname,
    atsScore: analysis.atsScore,
    skills: analysis.skills,
    missingSkills: analysis.missingSkills,
    suggestions: analysis.suggestions,
    summary: analysis.summary
  });

  return resume;
};

const getLatestResume = async (userId) => {
  return Resume.findOne({ userId }).sort({ createdAt: -1 });
};

export default {
  uploadResume,
  getLatestResume
};
