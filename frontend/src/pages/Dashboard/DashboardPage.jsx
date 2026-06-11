import { useQuery } from '@tanstack/react-query';
import { RefreshCcw } from 'lucide-react';
import { fetchAnalytics, fetchInterviewHistory } from '../../services/analyticsService.js';
import PageHeader from '../../components/common/PageHeader.jsx';
import Button from '../../components/ui/Button.jsx';
import Card from '../../components/ui/Card.jsx';
import ScoreChart from '../../components/analytics/ScoreChart.jsx';
import ProgressChart from '../../components/analytics/ProgressChart.jsx';
import ActivityChart from '../../components/analytics/ActivityChart.jsx';
import EmptyState from '../../components/common/EmptyState.jsx';
import ErrorMessage from '../../components/common/ErrorMessage.jsx';

const DashboardPage = () => {
  const {
    data: analytics = {},
    isLoading: analyticsLoading,
    error: analyticsError,
    refetch: refetchAnalytics
  } = useQuery({
    queryKey: ['analyticsOverview'],
    queryFn: fetchAnalytics,
    staleTime: 1000 * 60 * 2
  });

  const {
    data: historyData = { history: [] },
    isLoading: historyLoading,
    error: historyError
  } = useQuery({
    queryKey: ['interviewHistory'],
    queryFn: fetchInterviewHistory,
    staleTime: 1000 * 60 * 2
  });

  const isLoading = analyticsLoading || historyLoading;
  const hasInterviews = analytics.totalInterviews > 0;

  if (analyticsError || historyError) {
    return <ErrorMessage message="Unable to load analytics. Try refreshing." />;
  }

  if (isLoading) {
    return (
      <EmptyState
        title="Loading analytics"
        description="Fetching your latest performance metrics."
      />
    );
  }

  if (!hasInterviews) {
    return (
      <EmptyState
        title="No interview data available yet"
        description="Complete an interview to unlock your dashboard metrics."
      />
    );
  }

  const summaryCards = [
    {
      title: 'Interviews completed',
      value: analytics.totalInterviews,
      description: 'Total completed interviews with AI feedback.'
    },
    {
      title: 'Average score',
      value: `${analytics.averageScore}%`,
      description: 'Average score across completed sessions.'
    },
    {
      title: 'Latest score',
      value: `${analytics.latestScore}%`,
      description: 'Score from your most recent completed interview.'
    },
    {
      title: 'Latest recommendation',
      value: analytics.latestRecommendation || 'No recommendation yet',
      description: 'Targeted guidance from your latest interview.'
    }
  ];

  return (
    <div className="space-y-8">
      <PageHeader
        title="Dashboard"
        subtitle="Your latest interview performance, strength metrics, and growth insights in one place."
        actions={
          <Button variant="secondary" onClick={() => refetchAnalytics()}>
            <RefreshCcw className="mr-2 h-4 w-4" />
            Refresh
          </Button>
        }
      />

      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
        {summaryCards.map((card) => (
          <Card key={card.title} className="space-y-3">
            <p className="text-sm uppercase tracking-[0.28em] text-slate-500">
              {card.title}
            </p>
            <p className="text-4xl font-semibold text-slate-100">
              {card.value}
            </p>
            <p className="text-sm leading-6 text-slate-400">
              {card.description}
            </p>
          </Card>
        ))}
      </div>

      <div className="grid gap-6 xl:grid-cols-[0.7fr_0.3fr]">
        <div className="space-y-6">
          <ScoreChart data={analytics.performance || []} />
          <ProgressChart data={analytics.trends || []} />
        </div>

        <div className="space-y-6">
          <ActivityChart data={analytics.activity || []} />

          <Card>
            <div className="space-y-4">
              <p className="text-sm uppercase tracking-[0.24em] text-slate-500">
                Recent interviews
              </p>

              <div className="space-y-4">
                {historyData.history.length ? (
                  historyData.history.slice(0, 3).map((item) => (
                    <div key={item.id} className="rounded-3xl border border-slate-800/80 bg-slate-900/80 p-4">
                      <p className="font-semibold text-slate-100">{item.role}</p>
                      <p className="text-sm text-slate-400">
                        Completed {new Date(item.completedAt).toLocaleDateString('en-US')} · Score {item.score}%
                      </p>
                    </div>
                  ))
                ) : (
                  <p className="text-sm text-slate-400">No completed interviews found.</p>
                )}
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;
