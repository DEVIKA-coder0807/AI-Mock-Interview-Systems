import Groq from "groq-sdk";

if (!process.env.GROQ_API_KEY) {
  throw new Error("GROQ_API_KEY must be set in environment variables");
}

const client = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});
const parseJsonResponse = (rawText) => {
  const trimmed = rawText.trim();
  const jsonCandidate = trimmed.match(/\{[\s\S]*\}|\[[\s\S]*\]/);
  if (!jsonCandidate) {
    throw new Error('Unable to parse OpenAI response as JSON');
  }
  return JSON.parse(jsonCandidate[0]);
};

const normalizeQuestionType = (type) => {
  const value = String(type || '').toLowerCase();
  if (value.includes('hr')) return 'HR';
  if (value.includes('behavior')) return 'Behavioral';
  return 'Technical';
};

const buildInterviewPrompt = (role, difficulty, customRole, questionCount = 6, resumeSkills = [],topic="Mixed") => {
  const roleName = customRole?.trim() || role;
  const count = Number(questionCount) > 0 ? Number(questionCount) : 6;
  const skillContext = resumeSkills.length
    ? `Use these resume skills to personalize the technical and behavioral questions: ${resumeSkills.slice(0, 20).join(', ')}.`
    : 'No resume skills are available, so keep the questions role-specific.';

 return `You are an expert mock interview panel.

Generate ${count} interview questions for a ${roleName} role.

Difficulty: ${difficulty}

Selected Topic: ${topic}

${skillContext}

RULES:

${
  topic !== "Mixed"
    ? `- Ask ONLY ${topic} questions.
- Do not ask questions from any other subject.
- Do not ask HR questions.
- Do not ask Behavioral questions.`
    : `- Include a balanced mix of DSA, DBMS, Operating System, Computer Networks and OOPs questions.`
}

Every question must be useful for spoken interview practice.

Respond only with valid JSON:
{"questions":[{"question":"...","type":"Technical","difficulty":"${difficulty}","role":"${roleName}","topic":"${topic}"}]}

Do not include any additional text.`;
};

export const generateInterviewQuestions = async ({ role, difficulty, customRole, questionCount, resumeSkills = [],topic="Mixed" }) => {
  const prompt = buildInterviewPrompt(role, difficulty, customRole, questionCount, resumeSkills,topic);

  const response = await client.chat.completions.create({
  model: "llama-3.3-70b-versatile",
  messages: [
    {
      role: "user",
      content: prompt,
    },
  ],
});

const text = response.choices[0].message.content;
  const payload = parseJsonResponse(text);

  if (!Array.isArray(payload.questions) || payload.questions.length === 0) {
    throw new Error('AI did not return valid interview questions');
  }

  return payload.questions.map((question) => ({
    prompt: question.question || question.prompt,
    topic: question.topic || 'General',
    questionType: normalizeQuestionType(question.type || question.questionType),
    difficulty: question.difficulty || difficulty,
    role: question.role || customRole?.trim() || role
  }));
};

export const generateFeedbackForAnswer = async ({ question, answer, role, difficulty }) => {
  const prompt = `You are an expert interview evaluator. Analyze this interview answer and provide detailed feedback with scoring.

SCORING CRITERIA (0-100 scale):
- 85+: Excellent - comprehensive, well-structured, confident delivery
- 70-84: Good - solid understanding with minor gaps, clear communication
- 55-69: Fair - basic understanding but lacks depth or clarity
- Below 55: Poor - significant gaps or lack of understanding

EVALUATION FACTORS:
1. Technical Knowledge: Depth of understanding, accuracy, relevance to role
2. Communication: Clarity, structure (problem/approach/solution), conciseness
3. Confidence Level: High (assured tone), Medium (some hesitation), Low (uncertain)

Return ONLY valid JSON with no additional text:
{
  "score": <number 0-100>,
  "technicalScore": <number 0-100>,
  "communicationScore": <number 0-100>,
  "confidenceScore": <number 0-100>,
  "strengths": [<string>, <string>, <string>],
  "weaknesses": [<string>, <string>],
  "suggestions": [<string>, <string>],
  "confidenceLevel": "<High|Medium|Low>"
}

Question: "${question}"
Role: "${role}"
Difficulty: "${difficulty}"
Answer: "${answer}"`;
const response = await client.chat.completions.create({
  model: "llama-3.3-70b-versatile",
  messages: [
    {
      role: "user",
      content: prompt,
    },
  ],
});

const text = response.choices[0].message.content;
  const payload = parseJsonResponse(text);

  return {
    score: Math.min(100, Math.max(0, Number(payload.score) || 70)),
    technicalKnowledge: Math.min(100, Math.max(0, Number(payload.technicalScore || payload.technicalKnowledge) || Number(payload.score) || 70)),
    communicationClarity: Math.min(100, Math.max(0, Number(payload.communicationScore || payload.communicationClarity) || Number(payload.score) || 70)),
    confidenceScore: Math.min(100, Math.max(0, Number(payload.confidenceScore) || 70)),
    strengths: Array.isArray(payload.strengths) ? payload.strengths.slice(0, 5) : [],
    weaknesses: Array.isArray(payload.weaknesses) ? payload.weaknesses.slice(0, 5) : [],
    improvementSuggestions: Array.isArray(payload.suggestions || payload.improvementSuggestions) ? (payload.suggestions || payload.improvementSuggestions).slice(0, 5) : [],
    confidenceLevel: ['High', 'Medium', 'Low'].includes(payload.confidenceLevel) ? payload.confidenceLevel : 'Medium'
  };
};

export const analyzeResumeText = async ({ resumeText, targetRole = '' }) => {
  const prompt = `You are an expert resume reviewer and ATS evaluator. Analyze the resume text below using only the provided resume content.

Return ONLY valid JSON with no extra text:
{
  "atsScore": <number 0-100>,
  "summary": "<brief professional summary>",
  "skills": [<detected skill strings>],
  "missingSkills": [<important missing skill strings>],
  "suggestions": [<specific improvement suggestion strings>]
}

Target role/context: "${targetRole || 'General software/technical interview preparation'}"
Resume text:
"""${resumeText.slice(0, 12000)}"""`;

const response = await client.chat.completions.create({
  model: "llama-3.3-70b-versatile",
  messages: [
    {
      role: "user",
      content: prompt,
    },
  ],
});

const text = response.choices[0].message.content;
  const payload = parseJsonResponse(text);

  return {
    atsScore: Math.min(100, Math.max(0, Number(payload.atsScore) || 0)),
    summary: typeof payload.summary === 'string' ? payload.summary : '',
    skills: Array.isArray(payload.skills) ? payload.skills.filter(Boolean).slice(0, 30) : [],
    missingSkills: Array.isArray(payload.missingSkills) ? payload.missingSkills.filter(Boolean).slice(0, 20) : [],
    suggestions: Array.isArray(payload.suggestions) ? payload.suggestions.filter(Boolean).slice(0, 20) : []
  };
};


export default {
  generateInterviewQuestions,
  generateFeedbackForAnswer,
  analyzeResumeText
};
