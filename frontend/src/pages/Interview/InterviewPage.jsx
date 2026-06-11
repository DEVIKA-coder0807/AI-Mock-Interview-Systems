import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { useInterviewStore } from '../../store/interviewStore.js';
import { useSpeechRecognition } from '../../hooks/useSpeechRecognition.js';
import Button from '../../components/ui/Button.jsx';
import Card from '../../components/ui/Card.jsx';
import Select from '../../components/ui/Select.jsx';
import TextArea from '../../components/ui/TextArea.jsx';
import QuestionCard from '../../components/interview/QuestionCard.jsx';
import VoiceRecorder from '../../components/interview/VoiceRecorder.jsx';
import TranscriptBox from '../../components/interview/TranscriptBox.jsx';
import InterviewTimer from '../../components/interview/InterviewTimer.jsx';
import InterviewControls from '../../components/interview/InterviewControls.jsx';
import { interviewRoles, difficultyLevels, questionCountOptions } from '../../constants/interviewOptions.js';
import { useMutation } from '@tanstack/react-query';

const InterviewPage = () => {
  const navigate = useNavigate();
  const {
    role,
    difficulty,
    questionCount,
    interviewId,
    questions,
    currentQuestionIndex,
    transcript,
    answers,
    setRole,
    setDifficulty,
    setQuestionCount,
    setInterviewId,
    setQuestions,
    setCurrentQuestionIndex,
    setTranscript,
    setAnswers,
    setAnswerAtIndex,
    setStatus,
    resetInterview,
    status
  } = useInterviewStore();
 const speakQuestion = (question) => {
  speechSynthesis.cancel();

  const utterance = new SpeechSynthesisUtterance(question);

  utterance.rate = 1;
  utterance.pitch = 1;
  utterance.volume = 1;

  speechSynthesis.speak(utterance);
};

  const [seconds, setSeconds] = useState(0);
  const [topic, setTopic] = useState("Mixed");
  const [draftAnswer, setDraftAnswer] = useState('');
  const [mediaStream, setMediaStream] = useState(null);
  const [mediaError, setMediaError] = useState('');
  const videoRef = useRef(null);
  const { transcript: liveTranscript, listening, error: speechError, startListening, stopListening, resetTranscript, browserSupportsSpeechRecognition } = useSpeechRecognition();

  const stopMediaStream = useCallback(() => {
    setMediaStream((stream) => {
      stream?.getTracks().forEach((track) => track.stop());
      return null;
    });
  }, []);

  const requestMediaAccess = useCallback(async () => {
    if (!navigator.mediaDevices?.getUserMedia) {
      setMediaError('Camera and microphone access are not supported in this browser.');
      return false;
    }

    try {
      stopMediaStream();
      const stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: true });
      setMediaStream(stream);
      setMediaError('');
      return true;
    } catch (error) {
      const message =
        error?.name === 'NotAllowedError'
          ? 'Camera or microphone permission was denied.'
          : 'Unable to access camera and microphone.';
      setMediaError(message);
      toast.error(message);
      return false;
    }
  }, [stopMediaStream]);

  const generateQuestions = useMutation({
    mutationFn: ({ role, difficulty, questionCount,topic }) =>
      import('../../services/interviewService.js').then((module) => module.fetchInterviewQuestions({ role, difficulty, questionCount, topic })),
    onSuccess: (data) => {
      const interview = data.interview;
      setInterviewId(interview._id);
      setQuestions(interview.questions || []);
      setAnswers(Array(interview.questions?.length || questionCount).fill(''));
      setCurrentQuestionIndex(0);
      setStatus('running');
      setDraftAnswer('');
    }
  });

  const submitAnswerMutation = useMutation({
    mutationFn: ({ interviewId, questionId, userAnswer, answerType }) =>
      import('../../services/interviewService.js').then((module) =>
        module.submitInterviewResponse({ interviewId, questionId, userAnswer, answerType })
      )
  });

  useEffect(() => {
    if (status === 'running') {
      const timer = setInterval(() => setSeconds((value) => value + 1), 1000);
      return () => clearInterval(timer);
    }
    return undefined;
  }, [status]);

  useEffect(() => {
    setTranscript(liveTranscript);
    if (liveTranscript) {
      setDraftAnswer(liveTranscript);
      setAnswerAtIndex(currentQuestionIndex, liveTranscript);
    }
  }, [currentQuestionIndex, liveTranscript, setAnswerAtIndex, setTranscript]);

  useEffect(() => {
    setDraftAnswer(answers[currentQuestionIndex] || '');
  }, [answers, currentQuestionIndex]);

  const currentQuestion = useMemo(() => questions[currentQuestionIndex] || null, [questions, currentQuestionIndex]);
 useEffect(() => {
 if (currentQuestion?.prompt) {
    speakQuestion(currentQuestion.prompt);
  }
}, [currentQuestion]);

  const answeredCount = answers.filter(Boolean).length;

  useEffect(() => {
    if (videoRef.current && mediaStream) {
      videoRef.current.srcObject = mediaStream;
    }
  }, [mediaStream]);

  useEffect(() => () => {
    stopListening();
    stopMediaStream();
  }, [stopListening, stopMediaStream]);

  const saveCurrentAnswer = async () => {
    if (!interviewId || !currentQuestion) {
      return false;
    }

    if (!draftAnswer.trim()) {
      toast.error('Add an answer before submitting this question.');
      return false;
    }

    setAnswerAtIndex(currentQuestionIndex, draftAnswer);

    await submitAnswerMutation.mutateAsync({
      interviewId,
      questionId: currentQuestion._id,
      userAnswer: draftAnswer.trim(),
      answerType: transcript ? 'voice' : 'text'
    });

    return true;
  };

  const handleStartInterview = () => {
    resetInterview();
    stopListening();
    resetTranscript();
    setSeconds(0);
    requestMediaAccess();
    setStatus('loading');
    generateQuestions.mutate({ role, difficulty, questionCount,topic });
  };

  const handleNext = async () => {
    const saved = await saveCurrentAnswer();
    if (saved && currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    }
  };

  const handlePrevious = () => {
    setAnswerAtIndex(currentQuestionIndex, draftAnswer);
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(currentQuestionIndex - 1);
    }
  };

  const handleSubmit = async () => {
    speechSynthesis.cancel();
    if (currentQuestionIndex < questions.length - 1) {
      toast.error('Answer every question before submitting the final report.');
      return;
    }

    const saved = await saveCurrentAnswer();
    if (!saved) return;
    setStatus('completed');
    stopListening();
    stopMediaStream();
    navigate('/results');
  };

  const handleEndInterview = async () => {
     speechSynthesis.cancel();

    if (currentQuestion && draftAnswer.trim()) {
      const saved = await saveCurrentAnswer();
      if (!saved) return;
    }
    setStatus('completed');
    stopListening();
    stopMediaStream();
    navigate('/results');
  };

  const handleRecord = () => {
    if (!browserSupportsSpeechRecognition) return;
    if (listening) {
      stopListening();
    } else {
      resetTranscript();
      startListening();
    }
  };

  return (
    <div className="space-y-8">
      <div className="grid gap-6 xl:grid-cols-[0.7fr_0.3fr]">
        <Card className="space-y-6">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.24em] text-slate-500">AI Interview Module</p>
              <h1 className="text-3xl font-semibold text-slate-100">Practice with realistic prompts.</h1>
            </div>
            <div className="flex flex-wrap gap-3">
              <Button onClick={handleStartInterview} disabled={generateQuestions.isPending || status === 'running'}>
              {generateQuestions.isPending ? 'Generating...' : 'Start Interview'}
              </Button>
              <Button variant="secondary" onClick={handleEndInterview} disabled={status !== 'running' || submitAnswerMutation.isPending}>
                End Interview
              </Button>
            </div>
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            <Select label="Interview role" value={role} onChange={(event) => setRole(event.target.value)}>
              {interviewRoles.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </Select>
            <Select label="Difficulty" value={difficulty} onChange={(event) => setDifficulty(event.target.value)}>
              {difficultyLevels.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </Select>
            <Select
             label="Topic"
              value={topic}
             onChange={(e) => setTopic(e.target.value)}
>
  <option value="Mixed">Mixed</option>
  <option value="DSA">DSA</option>
  <option value="DBMS">DBMS</option>
  <option value="Operating System">Operating System</option>
  <option value="Computer Networks">Computer Networks</option>
  <option value="OOPs">OOPs</option>
  <option value="System Design">System Design</option>
</Select>
            <Select label="Number of questions" value={questionCount} onChange={(event) => setQuestionCount(Number(event.target.value))}>
              {questionCountOptions.map((count) => (
                <option key={count} value={count}>
                  {count}
                </option>
              ))}
            </Select>
          </div>
        </Card>

        <div className="space-y-6">
          <Card className="space-y-4">
            <div className="flex items-center justify-between gap-3">
              <div>
                <p className="text-sm uppercase tracking-[0.24em] text-slate-500">Camera</p>
                <h2 className="text-xl font-semibold text-slate-100">Live preview</h2>
              </div>
              <span className={`rounded-full px-3 py-1 text-xs font-semibold ${mediaStream ? 'bg-emerald-500/15 text-emerald-300' : 'bg-slate-800 text-slate-300'}`}>
                {mediaStream ? 'Active' : 'Off'}
              </span>
            </div>
            <div className="aspect-video overflow-hidden rounded-2xl border border-slate-800 bg-slate-950">
              {mediaStream ? (
                <video ref={videoRef} autoPlay muted playsInline className="h-full w-full object-cover" />
              ) : (
                <div className="flex h-full items-center justify-center px-4 text-center text-sm text-slate-400">
                  {mediaError || 'Camera preview starts when the interview begins.'}
                </div>
              )}
            </div>
            {mediaError ? <p className="text-sm text-rose-300">{mediaError}</p> : null}
          </Card>
          <InterviewTimer seconds={seconds} />
          <Card className="space-y-5">
            <p className="text-sm uppercase tracking-[0.24em] text-slate-500">Session status</p>
            <p className="text-xl font-semibold text-slate-100">
              {status === 'running' ? 'In progress' : status === 'completed' ? 'Completed' : 'Ready to start'}
            </p>
            <p className="text-sm leading-6 text-slate-400">Answered {answeredCount} of {questions.length || questionCount} questions.</p>
          </Card>
        </div>
      </div>

      {currentQuestion ? (
        <div className="grid gap-6 xl:grid-cols-[0.7fr_0.3fr]">
          <div className="space-y-6">
            <QuestionCard question={currentQuestion} index={currentQuestionIndex} total={questions.length} />
            <TextArea
              label="Your answer"
              value={draftAnswer}
              onChange={(event) => setDraftAnswer(event.target.value)}
              placeholder="Type your response or use the transcript above."
            />
            <TranscriptBox transcript={transcript || 'No transcript captured yet.'} />
            <InterviewControls
              onPrevious={handlePrevious}
              onNext={handleNext}
              onSubmit={handleSubmit}
              hasPrevious={currentQuestionIndex > 0}
              hasNext={currentQuestionIndex < questions.length - 1}
              disabled={submitAnswerMutation.isPending}
            />
          </div>
          <VoiceRecorder
            listening={listening}
            onStart={handleRecord}
            onStop={stopListening}
            supported={browserSupportsSpeechRecognition}
            error={speechError}
          />
        </div>
      ) : (
        <Card className="text-center">
          <p className="text-lg text-slate-300">Choose your interview settings and start the session to view questions.</p>
        </Card>
      )}
    </div>
  );
};

export default InterviewPage;
