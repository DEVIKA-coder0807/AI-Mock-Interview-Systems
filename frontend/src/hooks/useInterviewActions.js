import { useMutation, useQueryClient } from '@tanstack/react-query';
import { fetchInterviewQuestions, submitInterviewResponse } from '../services/interviewService.js';
import { useInterviewStore } from '../store/interviewStore.js';

export const useInterviewActions = () => {
  const queryClient = useQueryClient();
  const setQuestions = useInterviewStore((state) => state.setQuestions);
  const setStatus = useInterviewStore((state) => state.setStatus);

  const generateQuestions = useMutation({
    mutationFn: fetchInterviewQuestions,
    onSuccess: (data) => {
      setQuestions(data.interview?.questions || data.questions || []);
      setStatus('ready');
      queryClient.invalidateQueries({ queryKey: ['analyticsOverview'] });
    }
  });

  const submitResponses = useMutation({
    mutationFn: submitInterviewResponse,
    onSuccess: () => {
      setStatus('completed');
      queryClient.invalidateQueries({ queryKey: ['results'] });
    }
  });

  return { generateQuestions, submitResponses };
};
