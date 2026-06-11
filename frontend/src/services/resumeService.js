import api from './axiosInstance.js';

export const fetchLatestResumeAnalysis = async () => {
  const response = await api.get('/resume/latest');
  return response.data.data.resume;
};

export const uploadResume = async ({ file, targetRole }) => {
  const formData = new FormData();
  formData.append('resume', file);
  if (targetRole) {
    formData.append('targetRole', targetRole);
  }

  const response = await api.post('/resume/upload', formData);

  return response.data.data.resume;
};
