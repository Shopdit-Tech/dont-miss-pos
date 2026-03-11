'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Formik, Form, Field } from 'formik';
import * as yup from 'yup';
import { register, createUserProfile } from '@/lib/firebase/auth';
import { createOrganization, createMerchant } from '@/features/admin/services/org.service';

const registerSchema = yup.object({
  displayName: yup.string().min(2, 'Min 2 characters').required('Name is required'),
  email: yup.string().email('Invalid email').required('Email is required'),
  password: yup.string().min(6, 'Min 6 characters').required('Password is required'),
  confirmPassword: yup.string()
    .oneOf([yup.ref('password')], 'Passwords must match')
    .required('Confirm your password'),
  orgName: yup.string().min(2, 'Min 2 characters').required('Business name is required'),
  orgType: yup.string().oneOf(['restaurant', 'bar', 'cafe', 'food_truck', 'popup']).required('Select business type'),
  merchantName: yup.string().min(2, 'Min 2 characters').required('Location name is required'),
  phone: yup.string().required('Phone is required'),
});

type RegisterFormValues = yup.InferType<typeof registerSchema>;

export default function RegisterPage() {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (values: RegisterFormValues) => {
    setLoading(true);
    setError(null);

    try {
      // Step 1: Create Firebase Auth user
      const user = await register(values.email, values.password, values.displayName);

      // Step 2: Create organization in Firestore
      const orgId = await createOrganization({
        name: values.orgName,
        ownerId: user.uid,
        ownerName: values.displayName,
        ownerEmail: values.email,
        ownerPhone: values.phone,
      });

      // Step 3: Create first merchant
      const merchantId = await createMerchant(orgId, {
        name: values.merchantName,
        type: values.orgType as 'restaurant' | 'bar' | 'cafe' | 'food_truck' | 'popup',
        description: '',
        phone: values.phone,
        address: '',
      });

      // Step 4: Create user profile
      await createUserProfile(user.uid, {
        email: values.email,
        displayName: values.displayName,
        role: 'super_admin',
        organizationId: orgId,
        merchantIds: [merchantId],
      });

      // Navigate to admin dashboard
      router.push('/admin/dashboard');
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Registration failed. Please try again.';
      setError(message);
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-admin-bg flex items-center justify-center p-4 font-main">
      <div className="w-full max-w-lg">
        {/* Logo */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 mb-3">
            <div className="w-10 h-10 bg-admin-primary rounded-xl flex items-center justify-center text-white text-xl">
              🍽️
            </div>
            <span className="text-2xl font-bold text-admin-text">DMTS POS</span>
          </div>
          <p className="text-admin-muted text-base">
            Create your account to get started
          </p>
        </div>

        {/* Progress Steps */}
        <div className="flex items-center justify-center gap-2 mb-8">
          {[1, 2, 3].map((s) => (
            <div key={s} className="flex items-center gap-2">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold transition-all ${
                step >= s 
                  ? 'bg-admin-primary text-white' 
                  : 'bg-gray-200 text-admin-muted'
              }`}>
                {s}
              </div>
              {s < 3 && (
                <div className={`w-12 h-0.5 ${step > s ? 'bg-admin-primary' : 'bg-gray-200'}`} />
              )}
            </div>
          ))}
        </div>

        {/* Form Card */}
        <div className="bg-white rounded-2xl shadow-lg border border-admin-border p-8">
          {error && (
            <div className="bg-red-50 border border-red-200 rounded-lg p-3 mb-6 text-red-700 text-sm">
              {error}
            </div>
          )}

          <Formik
            initialValues={{
              displayName: '',
              email: '',
              password: '',
              confirmPassword: '',
              orgName: '',
              orgType: 'restaurant',
              merchantName: '',
              phone: '',
            }}
            validationSchema={registerSchema}
            onSubmit={handleSubmit}
          >
            {({ errors, touched, values, isValid }) => (
              <Form>
                {/* Step 1: Account */}
                {step === 1 && (
                  <div className="space-y-4">
                    <h2 className="text-xl font-bold text-admin-text mb-2">Your Account</h2>
                    <p className="text-admin-muted text-sm mb-6">Enter your personal details</p>

                    <div>
                      <label className="block text-sm font-medium text-admin-text mb-1.5">Full Name</label>
                      <Field
                        name="displayName"
                        placeholder="e.g. John Doe"
                        className="w-full px-4 py-3 border border-admin-border rounded-xl text-admin-text placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-admin-primary/30 focus:border-admin-primary transition-all font-main"
                      />
                      {touched.displayName && errors.displayName && (
                        <p className="text-red-500 text-xs mt-1">{errors.displayName}</p>
                      )}
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-admin-text mb-1.5">Email</label>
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
                      <label className="block text-sm font-medium text-admin-text mb-1.5">Password</label>
                      <Field
                        name="password"
                        type="password"
                        placeholder="Min 6 characters"
                        className="w-full px-4 py-3 border border-admin-border rounded-xl text-admin-text placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-admin-primary/30 focus:border-admin-primary transition-all font-main"
                      />
                      {touched.password && errors.password && (
                        <p className="text-red-500 text-xs mt-1">{errors.password}</p>
                      )}
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-admin-text mb-1.5">Confirm Password</label>
                      <Field
                        name="confirmPassword"
                        type="password"
                        placeholder="Re-enter password"
                        className="w-full px-4 py-3 border border-admin-border rounded-xl text-admin-text placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-admin-primary/30 focus:border-admin-primary transition-all font-main"
                      />
                      {touched.confirmPassword && errors.confirmPassword && (
                        <p className="text-red-500 text-xs mt-1">{errors.confirmPassword}</p>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={() => {
                        if (values.displayName && values.email && values.password && values.confirmPassword) {
                          setStep(2);
                        }
                      }}
                      className="w-full bg-admin-primary text-white py-3 rounded-xl text-base font-bold hover:bg-admin-primary-hover active:scale-[0.98] transition-all mt-4"
                    >
                      Continue →
                    </button>
                  </div>
                )}

                {/* Step 2: Business */}
                {step === 2 && (
                  <div className="space-y-4">
                    <h2 className="text-xl font-bold text-admin-text mb-2">Your Business</h2>
                    <p className="text-admin-muted text-sm mb-6">Tell us about your business</p>

                    <div>
                      <label className="block text-sm font-medium text-admin-text mb-1.5">Business Name</label>
                      <Field
                        name="orgName"
                        placeholder="e.g. Don't Miss This Saturday"
                        className="w-full px-4 py-3 border border-admin-border rounded-xl text-admin-text placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-admin-primary/30 focus:border-admin-primary transition-all font-main"
                      />
                      {touched.orgName && errors.orgName && (
                        <p className="text-red-500 text-xs mt-1">{errors.orgName}</p>
                      )}
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-admin-text mb-1.5">Business Type</label>
                      <Field
                        as="select"
                        name="orgType"
                        className="w-full px-4 py-3 border border-admin-border rounded-xl text-admin-text focus:outline-none focus:ring-2 focus:ring-admin-primary/30 focus:border-admin-primary transition-all font-main bg-white"
                      >
                        <option value="restaurant">Restaurant</option>
                        <option value="bar">Bar</option>
                        <option value="cafe">Cafe</option>
                        <option value="food_truck">Food Truck</option>
                        <option value="popup">Pop-up / Event</option>
                      </Field>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-admin-text mb-1.5">Phone</label>
                      <Field
                        name="phone"
                        type="tel"
                        placeholder="e.g. 0812345678"
                        className="w-full px-4 py-3 border border-admin-border rounded-xl text-admin-text placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-admin-primary/30 focus:border-admin-primary transition-all font-main"
                      />
                      {touched.phone && errors.phone && (
                        <p className="text-red-500 text-xs mt-1">{errors.phone}</p>
                      )}
                    </div>

                    <div className="flex gap-3 mt-4">
                      <button
                        type="button"
                        onClick={() => setStep(1)}
                        className="flex-1 py-3 rounded-xl text-base font-bold border border-admin-border text-admin-muted hover:bg-gray-50 transition-all"
                      >
                        ← Back
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          if (values.orgName && values.phone) setStep(3);
                        }}
                        className="flex-1 bg-admin-primary text-white py-3 rounded-xl text-base font-bold hover:bg-admin-primary-hover active:scale-[0.98] transition-all"
                      >
                        Continue →
                      </button>
                    </div>
                  </div>
                )}

                {/* Step 3: First Location */}
                {step === 3 && (
                  <div className="space-y-4">
                    <h2 className="text-xl font-bold text-admin-text mb-2">First Location</h2>
                    <p className="text-admin-muted text-sm mb-6">Set up your first merchant location</p>

                    <div>
                      <label className="block text-sm font-medium text-admin-text mb-1.5">Location Name</label>
                      <Field
                        name="merchantName"
                        placeholder="e.g. Main Branch"
                        className="w-full px-4 py-3 border border-admin-border rounded-xl text-admin-text placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-admin-primary/30 focus:border-admin-primary transition-all font-main"
                      />
                      {touched.merchantName && errors.merchantName && (
                        <p className="text-red-500 text-xs mt-1">{errors.merchantName}</p>
                      )}
                    </div>

                    <div className="bg-admin-bg border border-admin-border rounded-xl p-4 mt-4">
                      <h3 className="text-sm font-bold text-admin-text mb-2">Summary</h3>
                      <div className="space-y-1 text-sm text-admin-muted">
                        <p>👤 {values.displayName}</p>
                        <p>📧 {values.email}</p>
                        <p>🏪 {values.orgName} ({values.orgType})</p>
                        <p>📍 {values.merchantName || '...'}</p>
                        <p>📱 {values.phone}</p>
                      </div>
                    </div>

                    <div className="flex gap-3 mt-4">
                      <button
                        type="button"
                        onClick={() => setStep(2)}
                        className="flex-1 py-3 rounded-xl text-base font-bold border border-admin-border text-admin-muted hover:bg-gray-50 transition-all"
                      >
                        ← Back
                      </button>
                      <button
                        type="submit"
                        disabled={loading || !isValid}
                        className="flex-1 bg-admin-primary text-white py-3 rounded-xl text-base font-bold hover:bg-admin-primary-hover active:scale-[0.98] transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        {loading ? 'Creating...' : 'Create Account 🚀'}
                      </button>
                    </div>
                  </div>
                )}
              </Form>
            )}
          </Formik>
        </div>

        {/* Bottom link */}
        <p className="text-center mt-6 text-admin-muted text-sm">
          Already have an account?{' '}
          <a href="/login" className="text-admin-primary font-bold hover:underline">
            Sign in
          </a>
        </p>
      </div>
    </div>
  );
}
