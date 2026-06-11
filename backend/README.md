# AI Mock Interview Backend

A production-ready Node.js + Express backend for an AI-powered mock interview platform. This backend supports MongoDB persistence, JWT authentication, resume uploads, interview generation, answer storage, AI feedback, and report generation.

## Setup

1. Copy `.env` from `backend/.env` and populate the values:
   - `MONGO_URI`
   - `JWT_SECRET`
   - `CLOUDINARY_CLOUD_NAME`
   - `CLOUDINARY_API_KEY`
   - `CLOUDINARY_API_SECRET`
   - `OPENAI_API_KEY`
   - `FRONTEND_URL`

2. Install dependencies:

```bash
cd backend
npm install
```

3. Start the backend in development mode:

```bash
npm run dev
```

4. Production start:

```bash
npm start
```

## Folder Structure

```
backend/
├── src/
│    ├── config/
│    │    ├── aiProvider.js
│    │    ├── cloudinary.js
│    │    └── db.js
│    ├── controllers/
│    │    ├── authController.js
│    │    ├── feedbackController.js
│    │    ├── interviewController.js
│    │    ├── reportController.js
│    │    ├── resumeController.js
│    │    └── userController.js
│    ├── middleware/
│    │    ├── authMiddleware.js
│    │    ├── errorHandler.js
│    │    ├── uploadMiddleware.js
│    │    └── validationMiddleware.js
│    ├── models/
│    │    ├── Answer.js
│    │    ├── Feedback.js
│    │    ├── Interview.js
│    │    ├── Question.js
│    │    ├── Report.js
│    │    ├── Resume.js
│    │    └── User.js
│    ├── routes/
│    │    ├── authRoutes.js
│    │    ├── feedbackRoutes.js
│    │    ├── interviewRoutes.js
│    │    ├── reportRoutes.js
│    │    ├── resumeRoutes.js
│    │    └── userRoutes.js
│    ├── services/
│    │    ├── aiService.js
│    │    ├── authService.js
│    │    ├── interviewService.js
│    │    ├── reportService.js
│    │    └── resumeService.js
│    ├── utils/
│    │    ├── apiResponse.js
│    │    ├── constants.js
│    │    └── generateToken.js
│    └── app.js
├── server.js
├── package.json
├── .env
├── README.md
├── postman_collection.json
└── sample-documents.json
```

## API Endpoints

### Authentication

- `POST /auth/register`
- `POST /auth/login`
- `GET /auth/profile`

### Resume Upload

- `POST /resume/upload`

### Interview Management

- `POST /interview/generate`
- `POST /interview/start`
- `POST /answer/submit`

### AI Feedback

- `POST /feedback/generate`

### Reports

- `GET /report/:id`

### Health

- `GET /health`
- `GET /test`

## Sample Request Body

### Register

```json
{
  "name": "Alex Mason",
  "email": "alex@example.com",
  "password": "SuperSecure123",
  "role": "candidate"
}
```

### Login

```json
{
  "email": "alex@example.com",
  "password": "SuperSecure123"
}
```

### Generate Interview

```json
{
  "role": "Frontend Developer",
  "difficulty": "mid"
}
```

### Start Interview

```json
{
  "interviewId": "64de69f5a8c75916e852d012"
}
```

### Submit Answer

```json
{
  "interviewId": "64de69f5a8c75916e852d012",
  "questionId": "64de6a03a8c75916e852d015",
  "userAnswer": "I would use React Query to manage server state and keep UI responsive.",
  "answerType": "text"
}
```

### Generate Feedback

```json
{
  "answerId": "64de6a35a8c75916e852d019"
}
```

## Sample MongoDB Documents

This backend stores documents in collections such as `users`, `resumes`, `interviews`, `questions`, `answers`, `feedbacks`, and `reports`.

Example `users` document:

```json
{
  "_id": "64de6944a8c75916e852d003",
  "name": "Alex Mason",
  "email": "alex@example.com",
  "role": "candidate",
  "profileImage": "",
  "createdAt": "2026-06-10T12:00:00.000Z"
}
```

Example `interviews` document:

```json
{
  "_id": "64de69f5a8c75916e852d012",
  "userId": "64de6944a8c75916e852d003",
  "role": "Frontend Developer",
  "difficulty": "mid",
  "questionIds": ["64de6a03a8c75916e852d015", "64de6a04a8c75916e852d016"],
  "status": "generated",
  "createdAt": "2026-06-10T12:05:00.000Z"
}
```

Example `reports` document:

```json
{
  "_id": "64de6c52a8c75916e852d022",
  "interviewId": "64de69f5a8c75916e852d012",
  "userId": "64de6944a8c75916e852d003",
  "totalQuestions": 6,
  "averageScore": 82.5,
  "communicationScore": 84.5,
  "technicalScore": 83.5,
  "confidenceScore": 81.5,
  "finalRemarks": "Good understanding is present; focus on polishing delivery and confidence.",
  "recommendation": "Continue practicing targeted technical questions and answer structure.",
  "createdAt": "2026-06-10T12:10:00.000Z"
}
```

## Frontend Axios Integration Examples

Set the default base URL in the frontend Axios instance:

```js
import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:5000',
  headers: {
    'Content-Type': 'application/json'
  }
});

export default api;
```

### Authenticated Requests

```js
const token = localStorage.getItem('token');

const authApi = axios.create({
  baseURL: 'http://localhost:5000',
  headers: {
    Authorization: `Bearer ${token}`
  }
});
```

### Login Example

```js
await api.post('/auth/login', { email, password });
```

### Resume Upload Example

```js
const formData = new FormData();
formData.append('resume', file);
await authApi.post('/resume/upload', formData, {
  headers: { 'Content-Type': 'multipart/form-data' }
});
```

### Fetch Report

```js
const response = await authApi.get(`/report/${reportId}`);
```

## Production Best Practices

- Use secure environment variables in your host or container environment.
- Enable TLS/HTTPS on the production domain.
- Use MongoDB Atlas with IP allowlisting and strong credentials.
- Monitor API usage and request performance.
- Keep `JWT_SECRET` and `OPENAI_API_KEY` private.
- Set `NODE_ENV=production` for production deployments.
- Use a process manager such as PM2 or Docker for reliability.

## Postman Collection

A sample Postman collection is available in `postman_collection.json`.
