import Button from '../ui/Button.jsx';

const InterviewControls = ({ onPrevious, onNext, onSubmit, hasPrevious, hasNext, disabled }) => (
  <div className="flex flex-col gap-3 rounded-3xl border border-slate-800/90 bg-slate-900/80 p-5 sm:flex-row sm:items-center sm:justify-between">
    <div className="flex flex-wrap gap-3">
      <Button variant="ghost" onClick={onPrevious} disabled={!hasPrevious || disabled}>
        Previous
      </Button>
      <Button variant="ghost" onClick={onNext} disabled={!hasNext || disabled}>
        Next
      </Button>
    </div>
    <div className="flex flex-wrap gap-3">
      <Button variant="secondary" onClick={onSubmit} disabled={disabled}>
        Submit Answers
      </Button>
    </div>
  </div>
);

export default InterviewControls;
