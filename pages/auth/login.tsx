'use client';
import { useState } from 'react';
import { useRouter } from 'next/router';
import Link from 'next/link';
import { ROUTES } from '../../config/routes';

interface FormData {
  email: string;
  password: string;
  rememberMe: boolean;
}

export default function LoginPage() {
  const router = useRouter();
  const [formData, setFormData] = useState<FormData>({
    email: '',
    password: '',
    rememberMe: false,
  });
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    try {
      // TODO: Replace with your actual API call
      // Mock login logic based on email
      const { email, password } = formData;

      if (!email || !password) {
        setError('Please enter both email and password');
        setIsLoading(false);
        return;
      }

      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 500));

      // Determine role based on email (temporary logic)
      let role = 'admin';
      if (email.toLowerCase().includes('parent')) {
        role = 'parent';
      } else if (email.toLowerCase().includes('admin')) {
        role = 'admin';
      }

      // Store user data (replace with proper authentication later)
      localStorage.setItem('userRole', role);
      localStorage.setItem('userEmail', email);
      localStorage.setItem('token', 'mock-jwt-token-' + Date.now());

      // Redirect based on role
      if (role === 'admin') {
        router.push(ROUTES.ADMIN.DASHBOARD);
      } else if (role === 'parent') {
        router.push(ROUTES.PARENT.DASHBOARD);
      } else {
        router.push(ROUTES.HOME);
      }
    } catch (err) {
      setError('Login failed. Please try again.');
      setIsLoading(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
    // Clear error when user types
    if (error) setError('');
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      <div className="w-full max-w-md">
        <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl shadow-2xl border border-slate-700/50 p-8 md:p-12">
          <h1 className="text-4xl md:text-5xl font-bold text-white text-center mb-12">
            Log In
          </h1>

          <form onSubmit={handleSubmit} className="space-y-8">
            {/* Error Message */}
            {error && (
              <div className="bg-red-500/10 border border-red-500/50 text-red-400 px-4 py-3 rounded-lg text-sm">
                {error}
              </div>
            )}

            {/* Email */}
            <div>
              <label className="block text-white text-lg font-medium mb-3">
                Email
              </label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Enter your email"
                className="w-full bg-transparent border-b-2 border-slate-500 text-white placeholder-slate-400 py-3 px-2 focus:border-blue-400 focus:outline-none transition-colors text-lg"
                disabled={isLoading}
              />
            </div>

            {/* Password */}
            <div>
              <label className="block text-white text-lg font-medium mb-3">
                Password
              </label>
              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="Enter your password"
                className="w-full bg-transparent border-b-2 border-slate-500 text-white placeholder-slate-400 py-3 px-2 focus:border-blue-400 focus:outline-none transition-colors text-lg"
                disabled={isLoading}
              />
            </div>

            {/* Remember Me & Forgot Password */}
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <input
                  type="checkbox"
                  name="rememberMe"
                  checked={formData.rememberMe}
                  onChange={handleChange}
                  className="w-5 h-5 text-blue-500 bg-slate-700 border-slate-600 rounded focus:ring-2 focus:ring-blue-500 cursor-pointer"
                  disabled={isLoading}
                />
                <label className="ml-3 text-white text-base cursor-pointer">
                  Remember me
                </label>
              </div>
              
              <Link 
                href={ROUTES.AUTH.FORGOT_PASSWORD}
                className="text-cyan-400 hover:text-cyan-300 text-base underline"
              >
                Forgot Password?
              </Link>
            </div>

            {/* Submit Button */}
            <div className="pt-4">
              <button
                type="submit"
                disabled={isLoading}
                className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-bold py-4 px-12 rounded-full text-xl shadow-md hover:shadow-lg transform transition-all duration-300 hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
              >
                {isLoading ? 'Logging in...' : 'Log In'}
              </button>
            </div>



            {/* Footer Info */}
            <div className="pt-4 text-center">
              <p className="text-cyan-400 text-lg">
                Don't have an account?{' '}
                <Link href={ROUTES.AUTH.REGISTER} className="text-cyan-300 hover:text-cyan-200 underline font-medium">
                  Register
                </Link>
              </p>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}