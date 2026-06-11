import { create } from 'zustand';

export const useInterviewStore = create((set) => ({
  role: 'Software Engineer',
  difficulty: 'Medium',
  questionCount: 5,
  interviewId: null,
  questions: [],
  currentQuestionIndex: 0,
  transcript: '',
  answers: [],
  status: 'idle',
  setRole: (role) => set({ role }),
  setDifficulty: (difficulty) => set({ difficulty }),
  setQuestionCount: (questionCount) => set({ questionCount }),
  setInterviewId: (interviewId) => set({ interviewId }),
  setQuestions: (questions) => set({ questions }),
  setCurrentQuestionIndex: (currentQuestionIndex) => set({ currentQuestionIndex }),
  setTranscript: (transcript) => set({ transcript }),
  setAnswers: (answers) => set({ answers }),
  setAnswerAtIndex: (index, answer) =>
    set((state) => {
      const nextAnswers = [...state.answers];
      nextAnswers[index] = answer;
      return { answers: nextAnswers };
    }),
  resetInterview: () =>
    set({
      interviewId: null,
      questions: [],
      currentQuestionIndex: 0,
      transcript: '',
      answers: [],
      status: 'idle'
    }),
  setStatus: (status) => set({ status })
}));
