import { sendSuccess } from '../utils/apiResponse.js';

export const getCurrentUser = async (req, res, next) => {
  try {
    return sendSuccess(res, 'User profile loaded successfully', { user: req.user });
  } catch (error) {
    next(error);
  }
};

export const updateCurrentUser = async (req, res, next) => {
  try {
    const { name, email, role, experience, location } = req.body;

    const updatedFields = {
      name: name ?? req.user.name,
      email: email ?? req.user.email,
      role: role ?? req.user.role,
      experience: experience ?? req.user.experience,
      location: location ?? req.user.location
    };

    Object.assign(req.user, updatedFields);
    await req.user.save();

    return sendSuccess(res, 'User profile updated successfully', { user: req.user });
  } catch (error) {
    next(error);
  }
};
