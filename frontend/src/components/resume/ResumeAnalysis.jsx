import { AlertTriangle, CheckCircle2, Lightbulb, Sparkles, Target } from 'lucide-react';
import Card from '../ui/Card.jsx';

const ListBlock = ({ title, items, icon: Icon }) => (
  <Card className="space-y-4">
    <div className="flex items-center gap-3">
      <Icon className="h-5 w-5 text-brand-400" />
      <h3 className="text-lg font-semibold text-slate-100">{title}</h3>
    </div>
    {items?.length ? (
      <div className="flex flex-wrap gap-2">
        {items.map((item) => (
          <span key={item} className="rounded-full border border-slate-700 bg-slate-950/80 px-3 py-2 text-sm text-slate-200">
            {item}
          </span>
        ))}
      </div>
    ) : (
      <p className="text-sm text-slate-400">No items returned from the latest analysis.</p>
    )}
  </Card>
);

const ResumeAnalysis = ({ resume }) => {
  if (!resume) {
    return null;
  }

  return (
    <div className="space-y-6">
      <div className="grid gap-6 lg:grid-cols-[0.32fr_0.68fr]">
        <Card className="flex flex-col justify-between gap-6">
          <div>
            <p className="text-sm uppercase tracking-[0.24em] text-slate-500">ATS score</p>
            <p className="mt-4 text-6xl font-semibold text-slate-100">{resume.atsScore ?? 0}%</p>
          </div>
          <p className="text-sm text-slate-400">{resume.originalFileName}</p>
        </Card>

        <Card>
          <div className="flex items-center gap-3">
            <Sparkles className="h-5 w-5 text-brand-400" />
            <h2 className="text-xl font-semibold text-slate-100">Resume summary</h2>
          </div>
          <p className="mt-5 leading-7 text-slate-300">
            {resume.summary || 'No summary returned from the latest analysis.'}
          </p>
        </Card>
      </div>

      <div className="grid gap-6 xl:grid-cols-3">
        <ListBlock title="Detected skills" items={resume.skills} icon={CheckCircle2} />
        <ListBlock title="Missing skills" items={resume.missingSkills} icon={AlertTriangle} />
        <ListBlock title="Improvement suggestions" items={resume.suggestions} icon={Lightbulb} />
      </div>
    </div>
  );
};

export default ResumeAnalysis;
