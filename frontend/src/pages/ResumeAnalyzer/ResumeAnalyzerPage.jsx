import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import PageHeader from '../../components/common/PageHeader.jsx';
import EmptyState from '../../components/common/EmptyState.jsx';
import ErrorMessage from '../../components/common/ErrorMessage.jsx';
import ResumeAnalysis from '../../components/resume/ResumeAnalysis.jsx';
import ResumeUpload from '../../components/resume/ResumeUpload.jsx';
import { fetchLatestResumeAnalysis, uploadResume } from '../../services/resumeService.js';

const ResumeAnalyzerPage = () => {
  const queryClient = useQueryClient();

  const resumeQuery = useQuery({
    queryKey: ['latestResumeAnalysis'],
    queryFn: fetchLatestResumeAnalysis
  });

  const uploadMutation = useMutation({
    mutationFn: uploadResume,
    onSuccess: (resume) => {
      queryClient.setQueryData(['latestResumeAnalysis'], resume);
      toast.success('Resume analyzed successfully');
    }
  });

  return (
    <div className="space-y-8">
      <PageHeader
        title="Resume analyzer"
        subtitle="Upload a resume and review ATS score, extracted skills, missing skills, and AI improvement guidance."
      />

      <div className="grid gap-6 xl:grid-cols-[0.38fr_0.62fr]">
        <ResumeUpload onUpload={uploadMutation.mutate} isUploading={uploadMutation.isPending} />

        {resumeQuery.isError ? (
          <ErrorMessage message="Unable to load your latest resume analysis." />
        ) : resumeQuery.isPending ? (
          <EmptyState title="Loading resume analysis" description="Fetching your most recent resume review." />
        ) : resumeQuery.data ? (
          <ResumeAnalysis resume={resumeQuery.data} />
        ) : (
          <EmptyState title="No resume analyzed yet" description="Upload a PDF or DOCX resume to create your first analysis." />
        )}
      </div>
    </div>
  );
};

export default ResumeAnalyzerPage;
