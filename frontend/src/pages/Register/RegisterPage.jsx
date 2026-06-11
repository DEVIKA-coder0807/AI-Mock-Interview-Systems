import { useForm } from 'react-hook-form';
import { useNavigate, Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import Button from '../../components/ui/Button.jsx';
import Input from '../../components/ui/Input.jsx';
import { registerUser } from '../../services/authService.js';
import { useMutation } from '@tanstack/react-query';

const RegisterPage = () => {
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors }
  } = useForm({ defaultValues: { name: '', email: '', password: '', confirm: '' } });

  const registerMutation = useMutation({
    mutationFn: registerUser,
    onSuccess: (response) => {
      const emailVerificationRequired = response?.data?.emailVerificationRequired;

      if (!emailVerificationRequired) {
        toast.error('Invalid registration response received');
        return;
      }

      toast.success('Account created. Check your email for the OTP.');
      navigate('/verify-email', { state: { email: response?.data?.user?.email } });
    },
    onError: (error) => {
      toast.error(error?.response?.data?.message || 'Unable to register. Please try again.');
    }
  });

  const submit = (values) => {
    const payload = { name: values.name, email: values.email, password: values.password };
    registerMutation.mutate(payload);
  };

  return (
    <div className="min-h-screen bg-slate-950 px-4 py-16 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-md space-y-8 rounded-[32px] border border-slate-800/90 bg-slate-950/80 p-10 shadow-soft backdrop-blur-xl">
        <div className="space-y-2 text-center">
          <p className="text-sm uppercase tracking-[0.35em] text-brand-400">Create account</p>
          <h1 className="text-3xl font-semibold text-slate-100">Start your interview journey</h1>
          <p className="text-sm text-slate-400">Practice with AI-backed guidance and track your progress across each session.</p>
        </div>
        <form className="space-y-6" onSubmit={handleSubmit(submit)}>
          <Input
            label="Full name"
            type="text"
            placeholder="Alex Johnson"
            error={errors.name?.message}
            {...register('name', { required: 'Name is required' })}
          />
          <Input
            label="Email"
            type="email"
            placeholder="you@example.com"
            error={errors.email?.message}
            {...register('email', {
              required: 'Email is required',
              pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: 'Enter a valid email' }
            })}
          />
          <Input
            label="Password"
            type="password"
            placeholder="Choose a secure password"
            error={errors.password?.message}
            {...register('password', { required: 'Password is required', minLength: { value: 8, message: 'Minimum 8 characters' } })}
          />
          <Input
            label="Confirm password"
            type="password"
            placeholder="Repeat your password"
            error={errors.confirm?.message}
            {...register('confirm', {
              required: 'Confirm your password',
              validate: (value) => value === watch('password') || 'Passwords must match'
            })}
          />
          <Button type="submit" className="w-full" disabled={registerMutation.isPending}>
            {registerMutation.isPending ? 'Creating account...' : 'Create Account'}
          </Button>
        </form>
        <p className="text-center text-sm text-slate-400">
          Already have an account?{' '}
          <Link to="/login" className="text-brand-300 hover:text-brand-200">
            Sign in
          </Link>
        </p>
      </div>
    </div>
  );
};

export default RegisterPage;
