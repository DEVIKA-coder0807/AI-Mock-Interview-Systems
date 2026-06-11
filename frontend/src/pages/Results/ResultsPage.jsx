import { useQuery } from '@tanstack/react-query';
import { CheckCircle2, TrendingUp, ShieldCheck, Sparkles } from 'lucide-react';
import { fetchInterviewResults } from '../../services/resultsService.js';
import { getInterviewFeedback } from '../../services/feedbackService.js';
import PageHeader from '../../components/common/PageHeader.jsx';
import Card from '../../components/ui/Card.jsx';
import EmptyState from '../../components/common/EmptyState.jsx';
import ErrorMessage from '../../components/common/ErrorMessage.jsx';
import ScoreChart from '../../components/analytics/ScoreChart.jsx';

const ResultsPage = () => {
  const { data, isLoading, error } = useQuery({
    queryKey: ['results'],
    queryFn: fetchInterviewResults,
    staleTime: 1000 * 60 * 2
  });

  const interviewId = data?.interview?.id;
  const feedbackQuery = useQuery({
    queryKey: ['interviewFeedback', interviewId],
    queryFn: () => getInterviewFeedback(interviewId),
    enabled: Boolean(interviewId),
    staleTime: 1000 * 60 * 2
  });

  if (error || feedbackQuery.error) {
    return <ErrorMessage message="Failed to load results. Please check your connection." />;
  }

  if (isLoading || (Boolean(interviewId) && feedbackQuery.isPending)) {
    return (
      <EmptyState
        title="Loading results"
        description="Please wait while we summarize your interview feedback."
      />
    );
  }

  if (!data || !data.score) {
    return (
      <EmptyState
        title="No interview results available yet"
        description="Complete an interview to view your latest score breakdown and feedback."
      />
    );
  }

  const aggregatedScores = feedbackQuery.data?.aggregatedScores || {
    overallScore: data.score,
    communicationScore: data.communication,
    technicalScore: data.technical,
    confidenceScore: data.confidence
  };

  const feedbacks = feedbackQuery.data?.feedbacks || [];
  const uniqueList = (items) => [...new Set(items.flatMap((item) => item || []).filter(Boolean))];

  const strengths = uniqueList(feedbacks.map((item) => item.feedback?.strengths)).slice(0, 8);
  const weaknesses = uniqueList(feedbacks.map((item) => item.feedback?.weaknesses)).slice(0, 8);
  const suggestions = uniqueList(feedbacks.map((item) => item.feedback?.improvementSuggestions)).slice(0, 8);

  const summary = [
    { label: 'Overall score', value: `${aggregatedScores.overallScore ?? 0}%`, icon: Sparkles },
    { label: 'Communication', value: `${aggregatedScores.communicationScore ?? 0}%`, icon: CheckCircle2 },
    { label: 'Technical', value: `${aggregatedScores.technicalScore ?? 0}%`, icon: TrendingUp },
    { label: 'Confidence', value: `${aggregatedScores.confidenceScore ?? 0}%`, icon: ShieldCheck }
  ];

  const scoreData = [
    { name: 'Overall', value: aggregatedScores.overallScore ?? 0 },
    { name: 'Technical', value: aggregatedScores.technicalScore ?? 0 },
    { name: 'Communication', value: aggregatedScores.communicationScore ?? 0 },
    { name: 'Confidence', value: aggregatedScores.confidenceScore ?? 0 }
  ];

  return (
    <div className="space-y-8">
      <PageHeader title="Interview results" subtitle="Review your score breakdown, strengths, and targeted guidance." />

      <div className="grid gap-6 xl:grid-cols-4">
        {summary.map((item) => {
          const Icon = item.icon;
          return (
            <Card key={item.label} className="space-y-3">
              <div className="flex items-center gap-3 text-brand-400">
                <Icon className="h-5 w-5" />
                <p className="text-sm uppercase tracking-[0.24em] text-slate-500">{item.label}</p>
              </div>
              <p className="text-4xl font-semibold text-slate-100">{item.value}</p>
            </Card>
          );
        })}
      </div>

      <ScoreChart data={scoreData} />

      <div className="grid gap-6 xl:grid-cols-3">
        <Card>
          <h3 className="text-xl font-semibold text-slate-100">Strengths</h3>
          <ul className="mt-5 space-y-3 text-slate-300">
            {strengths.length > 0 ? (
              strengths.map((item) => (
                <li key={item} className="rounded-3xl border border-slate-800/80 bg-slate-900/80 p-4">
                  {item}
                </li>
              ))
            ) : (
              <li className="rounded-3xl border border-slate-800/80 bg-slate-900/80 p-4 text-slate-400">No strengths available yet.</li>
            )}
          </ul>
        </Card>

        <Card>
          <h3 className="text-xl font-semibold text-slate-100">Weaknesses</h3>
          <ul className="mt-5 space-y-3 text-slate-300">
            {weaknesses.length > 0 ? (
              weaknesses.map((item) => (
                <li key={item} className="rounded-3xl border border-slate-800/80 bg-slate-900/80 p-4">
                  {item}
                </li>
              ))
            ) : (
              <li className="rounded-3xl border border-slate-800/80 bg-slate-900/80 p-4 text-slate-400">No weaknesses available yet.</li>
            )}
          </ul>
        </Card>

        <Card>
          <h3 className="text-xl font-semibold text-slate-100">Recommended improvements</h3>
          <ul className="mt-5 space-y-3 text-slate-300">
            {suggestions.length > 0 ? (
              suggestions.map((item) => (
                <li key={item} className="rounded-3xl border border-slate-800/80 bg-slate-900/80 p-4">
                  {item}
                </li>
              ))
            ) : (
              <li className="rounded-3xl border border-slate-800/80 bg-slate-900/80 p-4 text-slate-400">No recommendations available yet.</li>
            )}
          </ul>
        </Card>
      </div>
    </div>
  );
};

export default ResultsPage;
