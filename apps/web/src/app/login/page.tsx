'use client';

import { useState } from 'react';
import { Formik, Form, Field } from 'formik';
import * as yup from 'yup';
import { useAuth } from '@/lib/hooks/useAuth';
import { useRouter } from 'next/navigation';

const loginSchema = yup.object({
  email: yup.string().email('Invalid email').required('Email is required'),
  password: yup.string().min(6, 'Minimum 6 characters').required('Password is required'),
});

export default function LoginPage() {
  const { login, error } = useAuth();
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (values: { email: string; password: string }) => {
    setLoading(true);
    try {
      await login(values.email, values.password);
      router.push('/admin/dashboard');
    } catch {
      // Error handled by useAuth
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-admin-bg flex items-center justify-center p-4 font-main">
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 mb-3">
            <div className="w-10 h-10 bg-admin-primary rounded-xl flex items-center justify-center text-white text-xl">
              🍽️
            </div>
            <span className="text-2xl font-bold text-admin-text">DMTS POS</span>
          </div>
          <p className="text-admin-muted text-base">
            Don&apos;t Miss This Saturday
          </p>
        </div>

        {/* Login Card */}
        <div className="bg-white rounded-2xl shadow-lg border border-admin-border p-8">
          <h2 className="text-xl font-bold text-admin-text mb-1">Welcome back</h2>
          <p className="text-admin-muted text-sm mb-6">Sign in to your account</p>

          {error && (
            <div className="bg-red-50 border border-red-200 rounded-lg p-3 mb-6 text-red-700 text-sm">
              {error}
            </div>
          )}

          <Formik
            initialValues={{ email: '', password: '' }}
            validationSchema={loginSchema}
            onSubmit={handleSubmit}
          >
            {({ errors, touched }) => (
              <Form className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-admin-text mb-1.5">
                    Email
                  </label>
                  <Field
                    name="email"
                    type="email"
                    placeholder="you@example.com"
                    className="w-full px-4 py-3 border border-admin-border rounded-xl text-admin-text placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-admin-primary/30 focus:border-admin-primary transition-all font-main"
                  />
                  {touched.email && errors.email && (
                    <p className="text-red-500 text-xs mt-1">{errors.email}</p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-admin-text mb-1.5">
                    Password
                  </label>
                  <Field
                    name="password"
                    type="password"
                    placeholder="Enter your password"
                    className="w-full px-4 py-3 border border-admin-border rounded-xl text-admin-text placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-admin-primary/30 focus:border-admin-primary transition-all font-main"
                  />
                  {touched.password && errors.password && (
                    <p className="text-red-500 text-xs mt-1">{errors.password}</p>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-admin-primary text-white py-3 rounded-xl text-base font-bold hover:bg-admin-primary-hover active:scale-[0.98] transition-all disabled:opacity-50 disabled:cursor-not-allowed mt-2"
                >
                  {loading ? 'Signing in...' : 'Sign In'}
                </button>
              </Form>
            )}
          </Formik>
        </div>

        {/* Register link */}
        <p className="text-center mt-6 text-admin-muted text-sm">
          Don&apos;t have an account?{' '}
          <a href="/register" className="text-admin-primary font-bold hover:underline">
            Create account
          </a>
        </p>

        <p className="text-center mt-2 text-gray-400 text-xs">
          Customers order by scanning QR code at your table
        </p>
      </div>
    </div>
  );
}
