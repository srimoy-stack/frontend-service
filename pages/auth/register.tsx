'use client';

// Dependencies
import { useState, useCallback } from 'react';
import { useRouter } from 'next/router';
import Link from 'next/link';
import { FormData } from '../../config/types';
import { ROUTES } from '../../config/routes';

// Constants for UI
const INITIAL_FORM_DATA: FormData = {
  fullName: '',
  email: '',
  phoneNumber: '',
  nric: '',
  numberOfChildren: '',
  password: '',
  confirmPassword: '',
  alternativePhoneNumber: '',
  addAlternativePhone: false,
};

const CHILDREN_OPTIONS = [
  { value: '', label: 'Please select', disabled: true },
  { value: '0', label: '0' },
  { value: '1', label: '1' },
  { value: '2', label: '2' },
  { value: '3', label: '3' },
  { value: '4', label: '4' },
  { value: '5+', label: '5+' },
];

// Custom Hook for Form Management
const useForm = (initialState: FormData) => {
  const [formData, setFormData] = useState(initialState);

  const handleChange = useCallback((e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    const checked = (e.target as HTMLInputElement).checked;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
  }, []);

  const resetForm = useCallback(() => setFormData(initialState), [initialState]);

  return { formData, setFormData, handleChange, resetForm };
};

// Main Component
export default function RegisterPage() {
  const router = useRouter();
  const { formData, handleChange, resetForm } = useForm(INITIAL_FORM_DATA);
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = useCallback(
    async (e: React.FormEvent) => {
      e.preventDefault();
      setError('');
      setIsLoading(true);

      try {
        // Validation
        if (!formData.fullName || !formData.email || !formData.password) {
          setError('Please fill in all required fields');
          setIsLoading(false);
          return;
        }

        if (formData.password !== formData.confirmPassword) {
          setError('Passwords do not match');
          setIsLoading(false);
          return;
        }

        // TODO: Replace with your actual API call
        console.log('Form submitted:', formData);

        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 1000));

        // Mock successful registration
        alert('Registration successful! Redirecting to login...');
        
        // Reset form
        resetForm();

        // Redirect to login page
        router.push(ROUTES.AUTH.LOGIN);

      } catch (err) {
        setError('Registration failed. Please try again.');
        setIsLoading(false);
      }
    },
    [formData, resetForm, router]
  );

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-gradient-to-br from-black via-gray-900 to-black relative overflow-hidden" role="main">
      <div className="w-full max-w-5xl z-10">
        <div className="bg-gray-900/50 backdrop-blur-lg rounded-3xl shadow-xl border border-gray-800/50 p-8 md:p-12 transition-all duration-300 hover:shadow-2xl">
          <h1
            className="text-5xl md:text-6xl font-extrabold text-white text-center mb-10 tracking-tight"
            style={{ animation: 'fadeIn 0.5s ease-in' }}
          >
            Register
          </h1>

          <form onSubmit={handleSubmit} className="space-y-10" noValidate>
            {/* Error Message */}
            {error && (
              <div className="bg-red-500/10 border border-red-500/50 text-red-400 px-4 py-3 rounded-lg text-sm text-center">
                {error}
              </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label htmlFor="fullName" className="block text-gray-300 text-lg font-semibold mb-3">
                  Full Name *
                </label>
                <input
                  id="fullName"
                  type="text"
                  name="fullName"
                  value={formData.fullName}
                  onChange={handleChange}
                  placeholder="Enter your full name"
                  className="w-full bg-transparent border-b-2 border-gray-600 text-white placeholder-gray-500 py-3 px-4 focus:border-blue-500 focus:outline-none transition-all duration-300 text-lg rounded-sm focus:ring-2 focus:ring-blue-500/50"
                  aria-required="true"
                  autoComplete="name"
                  disabled={isLoading}
                  required
                />
              </div>
              <div>
                <label htmlFor="email" className="block text-gray-300 text-lg font-semibold mb-3">
                  Email *
                </label>
                <input
                  id="email"
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Enter your email"
                  className="w-full bg-transparent border-b-2 border-gray-600 text-white placeholder-gray-500 py-3 px-4 focus:border-blue-500 focus:outline-none transition-all duration-300 text-lg rounded-sm focus:ring-2 focus:ring-blue-500/50"
                  aria-required="true"
                  autoComplete="email"
                  disabled={isLoading}
                  required
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label htmlFor="phoneNumber" className="block text-gray-300 text-lg font-semibold mb-3">
                  Phone Number *
                </label>
                <input
                  id="phoneNumber"
                  type="tel"
                  name="phoneNumber"
                  value={formData.phoneNumber}
                  onChange={handleChange}
                  placeholder="Enter your phone number"
                  className="w-full bg-transparent border-b-2 border-gray-600 text-white placeholder-gray-500 py-3 px-4 focus:border-blue-500 focus:outline-none transition-all duration-300 text-lg rounded-sm focus:ring-2 focus:ring-blue-500/50"
                  aria-required="true"
                  autoComplete="tel"
                  disabled={isLoading}
                  required
                />
              </div>
              <div>
                <label htmlFor="nric" className="block text-gray-300 text-lg font-semibold mb-3">
                  NRIC
                </label>
                <input
                  id="nric"
                  type="text"
                  name="nric"
                  value={formData.nric}
                  onChange={handleChange}
                  placeholder="Enter your NRIC"
                  className="w-full bg-transparent border-b-2 border-gray-600 text-white placeholder-gray-500 py-3 px-4 focus:border-blue-500 focus:outline-none transition-all duration-300 text-lg rounded-sm focus:ring-2 focus:ring-blue-500/50"
                  disabled={isLoading}
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label htmlFor="numberOfChildren" className="block text-gray-300 text-lg font-semibold mb-3">
                  Number of Children
                </label>
                <select
                  id="numberOfChildren"
                  name="numberOfChildren"
                  value={formData.numberOfChildren}
                  onChange={handleChange}
                  className="w-full bg-gray-800/60 backdrop-blur-sm border border-gray-700 rounded-lg text-white py-3 px-4 focus:border-blue-500 focus:outline-none transition-all duration-300 text-lg appearance-none cursor-pointer"
                  style={{
                    backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 12 12'%3E%3Cpath fill='%23ffffff' d='M6 9L1 4h10z'/%3E%3C/svg%3E")`,
                    backgroundRepeat: 'no-repeat',
                    backgroundPosition: 'right 1rem center',
                  }}
                  disabled={isLoading}
                >
                  {CHILDREN_OPTIONS.map(({ value, label, disabled }) => (
                    <option key={value} value={value} disabled={disabled} className={disabled ? 'text-gray-500' : ''}>
                      {label}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label htmlFor="password" className="block text-gray-300 text-lg font-semibold mb-3">
                  Password *
                </label>
                <input
                  id="password"
                  type="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="Enter your password"
                  className="w-full bg-transparent border-b-2 border-gray-600 text-white placeholder-gray-500 py-3 px-4 focus:border-blue-500 focus:outline-none transition-all duration-300 text-lg rounded-sm focus:ring-2 focus:ring-blue-500/50"
                  aria-required="true"
                  autoComplete="new-password"
                  disabled={isLoading}
                  required
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label htmlFor="confirmPassword" className="block text-gray-300 text-lg font-semibold mb-3">
                  Confirm Password *
                </label>
                <input
                  id="confirmPassword"
                  type="password"
                  name="confirmPassword"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  placeholder="Confirm your password"
                  className="w-full bg-transparent border-b-2 border-gray-600 text-white placeholder-gray-500 py-3 px-4 focus:border-blue-500 focus:outline-none transition-all duration-300 text-lg rounded-sm focus:ring-2 focus:ring-blue-500/50"
                  aria-required="true"
                  autoComplete="new-password"
                  disabled={isLoading}
                  required
                />
              </div>
              <div>
                <div className="flex items-center mb-4">
                  <input
                    id="addAlternativePhone"
                    type="checkbox"
                    name="addAlternativePhone"
                    checked={formData.addAlternativePhone}
                    onChange={handleChange}
                    className="w-5 h-5 text-blue-500 bg-gray-700 border-gray-600 rounded focus:ring-2 focus:ring-blue-500 cursor-pointer transition-all duration-200"
                    disabled={isLoading}
                  />
                  <label htmlFor="addAlternativePhone" className="ml-3 text-gray-300 text-lg font-medium cursor-pointer select-none">
                    Add Alternative Phone Number
                  </label>
                </div>
                {formData.addAlternativePhone && (
                  <input
                    id="alternativePhoneNumber"
                    type="tel"
                    name="alternativePhoneNumber"
                    value={formData.alternativePhoneNumber}
                    onChange={handleChange}
                    placeholder="Enter alternative phone number"
                    className="w-full bg-transparent border-b-2 border-gray-600 text-white placeholder-gray-500 py-3 px-4 focus:border-blue-500 focus:outline-none transition-all duration-300 text-lg rounded-sm focus:ring-2 focus:ring-blue-500/50"
                    autoComplete="tel"
                    disabled={isLoading}
                  />
                )}
              </div>
            </div>

            <div className="pt-6 text-center">
              <button
                type="submit"
                disabled={isLoading}
                className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-bold py-4 px-12 rounded-full text-xl shadow-md hover:shadow-lg transform transition-all duration-300 hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
              >
                {isLoading ? 'Registering...' : 'Register'}
              </button>
            </div>

            <div className="space-y-4 pt-6 text-center">
              <p className="text-gray-400 text-lg">
                * You need to pay <span className="text-yellow-400">$10</span> as registration fee.
              </p>
              <p className="text-gray-400 text-lg">
                Already have an account?{' '}
                <Link href={ROUTES.AUTH.LOGIN} className="text-blue-400 hover:text-blue-300 underline font-medium transition-colors duration-200">
                  Log in
                </Link>
              </p>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}