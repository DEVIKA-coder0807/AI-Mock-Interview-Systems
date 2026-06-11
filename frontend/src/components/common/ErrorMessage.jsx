const ErrorMessage = ({ message = 'Something went wrong. Please try again.' }) => (
  <div className="rounded-3xl border border-rose-500/25 bg-rose-500/10 p-5 text-sm text-rose-200">
    {message}
  </div>
);

export default ErrorMessage;
