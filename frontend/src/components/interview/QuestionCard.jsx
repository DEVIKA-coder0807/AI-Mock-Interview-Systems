import Card from '../ui/Card.jsx';

const QuestionCard = ({ question, index, total }) => {
  const title = question.title || question.prompt || 'Interview question';
  const body = question.body || question.prompt || 'Answer the question with a clear and structured response.';
  const type = question.type || question.questionType || 'Interview';
  const difficulty = question.difficulty;

  return (
    <Card>
      <div className="flex items-center justify-between gap-4 text-slate-400">
        <span className="rounded-full bg-slate-800/80 px-3 py-1 text-xs uppercase tracking-[0.25em]">Question {index + 1}</span>
        <span className="text-sm">{index + 1} of {total}</span>
      </div>
      <div className="mt-4 flex flex-wrap gap-2">
        <span className="rounded-full border border-brand-500/30 bg-brand-500/10 px-3 py-1 text-xs font-semibold text-brand-200">{type}</span>
        {difficulty ? (
          <span className="rounded-full border border-slate-700 bg-slate-950/70 px-3 py-1 text-xs font-semibold text-slate-300">{difficulty}</span>
        ) : null}
      </div>
      <h3 className="mt-4 text-xl font-semibold text-slate-100">{title}</h3>
      <p className="mt-3 leading-7 text-slate-300">{body}</p>
    </Card>
  );
};

export default QuestionCard;
