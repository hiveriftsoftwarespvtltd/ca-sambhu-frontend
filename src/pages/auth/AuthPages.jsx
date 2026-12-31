import { useState } from 'react';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Eye, EyeOff, Lock } from 'lucide-react';
import { toast } from 'sonner';
import { useAuth } from '@/context/AuthContext';
import { Button } from '@/components/common/Button';
import { SEO } from '@/components/seo/SEO';
import BRAND from '@/config/brand.config';

const loginSchema = z.object({
  email: z.string().trim().email('Please enter a valid email address.'),
  password: z.string().min(4, 'Password must be at least 4 characters.'),
});

export function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [showPassword, setShowPassword] = useState(false);
  const [serverError, setServerError] = useState('');

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: '', password: '' },
  });

  const onSubmit = async (values) => {
    setServerError('');
    try {
      const { user, message } = await login(values);
      toast.success(message || 'Signed in successfully.');
      const from = location.state?.from?.pathname;
      const target = from || (user?.role === 'admin' ? '/admin' : '/account/profile');
      navigate(target, { replace: true });
    } catch (err) {
      setServerError(err?.message || 'Invalid email or password.');
    }
  };

  return (
    <div className="w-full max-w-md rounded-2xl border border-[#CDD9F0] bg-white p-7 sm:p-9 shadow-sm">
      <SEO title="Sign In" path="/login" noIndex />
      <div className="mb-6 text-center">
        <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-[#F0F5FC] text-[#0E2A5E]">
          <Lock className="h-5 w-5" aria-hidden="true" />
        </div>
        <h1 className="text-2xl font-bold text-[#0E2A5E]">Admin Sign In</h1>
        <p className="mt-1.5 text-sm text-[#667085]">
          Sign in to manage articles, consultations, FAQs, and compliance records for{' '}
          {BRAND.firmName}.
        </p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-4">
        <div>
          <label htmlFor="login-email" className="block text-sm font-medium text-[#0E2A5E]">
            Email Address
          </label>
          <input
            id="login-email"
            type="email"
            autoComplete="email"
            placeholder="admin@shambhukumar.co.in"
            className="mt-1.5 w-full min-h-[44px] rounded-lg border border-[#D0D5DD] px-3.5 text-sm text-[#0E2A5E] focus:border-[#0E2A5E] focus:outline-none focus:ring-2 focus:ring-[#0E2A5E]/15"
            {...register('email')}
          />
          {errors.email ? (
            <p className="mt-1 text-xs text-[#DC2626]" role="alert">{errors.email.message}</p>
          ) : null}
        </div>

        <div>
          <label htmlFor="login-password" className="block text-sm font-medium text-[#0E2A5E]">
            Password
          </label>
          <div className="relative mt-1.5">
            <input
              id="login-password"
              type={showPassword ? 'text' : 'password'}
              autoComplete="current-password"
              placeholder="Enter your password"
              className="w-full min-h-[44px] rounded-lg border border-[#D0D5DD] pl-3.5 pr-11 text-sm text-[#0E2A5E] focus:border-[#0E2A5E] focus:outline-none focus:ring-2 focus:ring-[#0E2A5E]/15"
              {...register('password')}
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              aria-label={showPassword ? 'Hide password' : 'Show password'}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-[#667085] hover:text-[#0E2A5E] cursor-pointer"
            >
              {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            </button>
          </div>
          {errors.password ? (
            <p className="mt-1 text-xs text-[#DC2626]" role="alert">{errors.password.message}</p>
          ) : null}
        </div>

        {serverError ? (
          <div className="rounded-lg border border-red-200 bg-red-50 px-3.5 py-2.5 text-sm text-[#DC2626]" role="alert">
            {serverError}
          </div>
        ) : null}

        <Button type="submit" variant="navy" className="w-full" isLoading={isSubmitting}>
          Sign In
        </Button>
      </form>

      <p className="mt-6 text-center text-xs text-[#667085]">
        Account provisioning is managed by the firm administrator.{' '}
        <Link to="/register" className="font-semibold text-[#0E2A5E] hover:underline">
          Learn more
        </Link>
      </p>
    </div>
  );
}

export function RegisterPage() {
  return (
    <div className="w-full max-w-md rounded-2xl border border-[#CDD9F0] bg-white p-7 sm:p-9 text-center shadow-sm">
      <SEO title="Registration" path="/register" noIndex />
      <h1 className="text-2xl font-bold text-[#0E2A5E]">Account Registration Unavailable</h1>
      <p className="mt-3 text-sm leading-relaxed text-[#3D5080]">
        Self-service public registration is not enabled on the current backend API. Administrative
        accounts are provisioned directly by the system owner.
      </p>
      <div className="mt-6 flex flex-col gap-2.5">
        <Button variant="navy" to="/login">
          Go to Sign In
        </Button>
        <Button variant="secondary" to="/contact">
          Contact Firm
        </Button>
      </div>
    </div>
  );
}

export function ProfilePage() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  return (
    <div className="mx-auto max-w-2xl">
      <SEO title="My Profile" path="/admin/profile" noIndex />
      <h1 className="heading-h2 text-[#0E2A5E]">Account Profile</h1>
      <p className="mt-1 text-sm text-[#667085]">
        Details returned by <code className="rounded bg-[#F0F5FC] px-1.5 py-0.5 text-xs">GET /shambhu_api/auth/me</code>.
      </p>

      <div className="mt-6 rounded-2xl border border-[#CDD9F0] bg-white p-6 md:p-8 space-y-4">
        <dl className="divide-y divide-[#CDD9F0] text-sm">
          <div className="flex justify-between py-3">
            <dt className="font-medium text-[#667085]">Name</dt>
            <dd className="font-semibold text-[#0E2A5E]">{user?.name || '—'}</dd>
          </div>
          <div className="flex justify-between py-3">
            <dt className="font-medium text-[#667085]">Email</dt>
            <dd className="font-semibold text-[#0E2A5E]">{user?.email || '—'}</dd>
          </div>
          <div className="flex justify-between py-3">
            <dt className="font-medium text-[#667085]">Role</dt>
            <dd className="capitalize font-semibold text-[#0E2A5E]">{user?.role || '—'}</dd>
          </div>
        </dl>

        <div className="pt-4">
          <Button
            variant="danger"
            size="sm"
            onClick={() => {
              logout();
              navigate('/login');
            }}
          >
            Sign Out
          </Button>
        </div>
      </div>
    </div>
  );
}
