import api from './axiosInstance.js';

export const fetchUserProfile = async () => {
  const response = await api.get('/user/profile');
  return response.data.data?.user;
};

export const updateUserProfile = async (profile) => {
  const response = await api.put('/user/profile', profile);
  return response.data.data?.user;
};
