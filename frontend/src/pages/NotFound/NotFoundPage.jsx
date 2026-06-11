import { Link } from 'react-router-dom';
import Button from '../../components/ui/Button.jsx';

const NotFoundPage = () => (
  <div className="min-h-screen bg-slate-950 px-4 py-16 sm:px-6 lg:px-8">
    <div className="mx-auto max-w-3xl rounded-[32px] border border-slate-800/90 bg-slate-950/80 p-10 text-center shadow-soft backdrop-blur-xl">
      <h1 className="text-6xl font-semibold text-slate-100">404</h1>
      <p className="mt-4 text-xl text-slate-300">Oops! The page you are looking for does not exist.</p>
      <Link to="/" className="mt-8 inline-block">
        <Button>Return home</Button>
      </Link>
    </div>
  </div>
);

export default NotFoundPage;
