import { useForm } from 'react-hook-form';
import { useNavigate, Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import Button from '../../components/ui/Button.jsx';
import Input from '../../components/ui/Input.jsx';
import { loginUser } from '../../services/authService.js';
import { useAuthStore } from '../../store/authStore.js';
import { useMutation } from '@tanstack/react-query';

const LoginPage = () => {
  const navigate = useNavigate();

  const setToken = useAuthStore((state) => state.setToken);
  const setUser = useAuthStore((state) => state.setUser);

  const {
    register,
    handleSubmit,
    formState: { errors }
  } = useForm({
    defaultValues: {
      email: '',
      password: ''
    }
  });

  const loginMutation = useMutation({
    mutationFn: loginUser,

    onSuccess: (response) => {
      const token = response?.data?.token;
      const user = response?.data?.user;

      if (!token || !user) {
        toast.error('Invalid login response received');
        return;
      }

      setToken(token);
      setUser(user);

      toast.success('Welcome back!');
      navigate('/dashboard');
    },

    onError: (error) => {
      toast.error(
        error?.response?.data?.message ||
          'Unable to sign in. Check your credentials and try again.'
      );
    }
  });

  const submit = (values) => {
    loginMutation.mutate(values);
  };

  return (
    <div className="min-h-screen bg-slate-950 px-4 py-16 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-md space-y-8 rounded-[32px] border border-slate-800/90 bg-slate-950/80 p-10 shadow-soft backdrop-blur-xl">
        <div className="space-y-2 text-center">
          <p className="text-sm uppercase tracking-[0.35em] text-brand-400">
            Sign in
          </p>

          <h1 className="text-3xl font-semibold text-slate-100">
            Welcome back
          </h1>

          <p className="text-sm text-slate-400">
            Access your interview workspace and analytics dashboard.
          </p>
        </div>

        <form
          className="space-y-6"
          onSubmit={handleSubmit(submit)}
        >
          <Input
            label="Email"
            type="email"
            placeholder="you@example.com"
            error={errors.email?.message}
            {...register('email', {
              required: 'Email is required',
              pattern: {
                value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                message: 'Enter a valid email'
              }
            })}
          />

          <Input
            label="Password"
            type="password"
            placeholder="Enter your password"
            error={errors.password?.message}
            {...register('password', {
              required: 'Password is required'
            })}
          />

          <Button
            type="submit"
            className="w-full"
            disabled={loginMutation.isPending}
          >
            {loginMutation.isPending
              ? 'Signing in...'
              : 'Sign In'}
          </Button>
        </form>

        <p className="text-center text-sm text-slate-400">
          New to the platform?{' '}
          <Link
            to="/register"
            className="text-brand-300 hover:text-brand-200"
          >
            Create an account
          </Link>
        </p>
      </div>
    </div>
  );
};

export default LoginPage;
