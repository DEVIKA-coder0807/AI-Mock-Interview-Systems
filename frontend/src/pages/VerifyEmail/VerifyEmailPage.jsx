import { useMutation } from '@tanstack/react-query';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { useForm } from 'react-hook-form';
import { useState } from 'react';
import Button from '../../components/ui/Button.jsx';
import Input from '../../components/ui/Input.jsx';
import { resendEmailOtp, verifyEmailOtp } from '../../services/authService.js';
import { useAuthStore } from '../../store/authStore.js';

const VerifyEmailPage = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const registeredEmail = location.state?.email || '';
  const [statusMessage, setStatusMessage] = useState('');
  const [errorMessage, setErrorMessage] = useState('');

  const setToken = useAuthStore((state) => state.setToken);
  const setUser = useAuthStore((state) => state.setUser);

  const {
    register,
    handleSubmit,
    getValues,
    formState: { errors }
  } = useForm({
    defaultValues: {
      email: registeredEmail,
      otp: ''
    }
  });

  const verifyMutation = useMutation({
    mutationFn: verifyEmailOtp,
    onSuccess: (response) => {
      const token = response?.data?.token;
      const user = response?.data?.user;

      if (!token || !user) {
        setStatusMessage('');
        setErrorMessage('Invalid verification response received');
        toast.error('Invalid verification response received');
        return;
      }

      setErrorMessage('');
      setStatusMessage('Email verified successfully. Redirecting to dashboard...');
      setToken(token);
      setUser(user);
      toast.success('Email verified successfully!');
      navigate('/dashboard');
    },
    onError: (error) => {
      const message = error?.response?.data?.message || 'Unable to verify OTP. Please try again.';
      setStatusMessage('');
      setErrorMessage(message);
      toast.error(message);
    }
  });

  const resendMutation = useMutation({
    mutationFn: resendEmailOtp,
    onSuccess: () => {
      setErrorMessage('');
      setStatusMessage('A new OTP has been sent to your email.');
      toast.success('A new OTP has been sent to your email.');
    },
    onError: (error) => {
      const message = error?.response?.data?.message || 'Unable to resend OTP. Please try again.';
      setStatusMessage('');
      setErrorMessage(message);
      toast.error(message);
    }
  });

  const submit = (values) => {
    verifyMutation.mutate({
      email: values.email,
      otp: values.otp
    });
  };

  const resendOtp = () => {
    const email = getValues('email');
    if (!email) {
      setStatusMessage('');
      setErrorMessage('Enter your email before requesting a new OTP.');
      toast.error('Enter your email before requesting a new OTP.');
      return;
    }

    resendMutation.mutate({ email });
  };

  return (
    <div className="min-h-screen bg-slate-950 px-4 py-16 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-md space-y-8 rounded-[32px] border border-slate-800/90 bg-slate-950/80 p-10 shadow-soft backdrop-blur-xl">
        <div className="space-y-2 text-center">
          <p className="text-sm uppercase tracking-[0.35em] text-brand-400">Verify email</p>
          <h1 className="text-3xl font-semibold text-slate-100">Enter your OTP</h1>
          <p className="text-sm text-slate-400">
            We sent a 6-digit code to your email. It expires in 5 minutes.
          </p>
        </div>

        <form className="space-y-6" onSubmit={handleSubmit(submit)}>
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
            label="OTP"
            type="text"
            inputMode="numeric"
            placeholder="123456"
            error={errors.otp?.message}
            {...register('otp', {
              required: 'OTP is required',
              pattern: { value: /^\d{6}$/, message: 'Enter the 6-digit OTP' }
            })}
          />

          <Button type="submit" className="w-full" disabled={verifyMutation.isPending}>
            {verifyMutation.isPending ? 'Verifying...' : 'Verify Email'}
          </Button>
        </form>

        {errorMessage ? (
          <div className="rounded-3xl border border-rose-500/25 bg-rose-500/10 p-4 text-sm text-rose-200">
            {errorMessage}
          </div>
        ) : null}

        {statusMessage ? (
          <div className="rounded-3xl border border-emerald-500/25 bg-emerald-500/10 p-4 text-sm text-emerald-200">
            {statusMessage}
          </div>
        ) : null}

        <div className="space-y-4 text-center">
          <button
            type="button"
            className="text-sm font-medium text-brand-300 transition hover:text-brand-200 disabled:cursor-not-allowed disabled:opacity-60"
            disabled={resendMutation.isPending}
            onClick={resendOtp}
          >
            {resendMutation.isPending ? 'Sending OTP...' : 'Resend OTP'}
          </button>

          <p className="text-sm text-slate-400">
            Already verified?{' '}
            <Link to="/login" className="text-brand-300 hover:text-brand-200">
              Sign in
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default VerifyEmailPage;
