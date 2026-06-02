import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';

const Register = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { login, googleLogin, isLoading } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    login(email, name);
    navigate('/');
  };

  const handleGoogleClick = () => {
    googleLogin();
    setTimeout(() => navigate('/'), 2000);
  };

  return (
    <div className="min-h-screen pt-32 pb-20 bg-black flex items-center justify-center px-6">
      <div className="w-full max-w-[400px] space-y-12">
        {/* Header */}
        <div className="text-center space-y-4">
          <h1 className="text-3xl font-bold tracking-[0.2em] uppercase">Create Account</h1>
          <p className="text-[11px] text-zinc-500 tracking-widest uppercase">
            Join the Street Fleece vanguard
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-8">
          <div className="space-y-6">
            <div className="relative group">
              <input 
                type="text" 
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Full Name"
                className="w-full bg-transparent border-b border-zinc-800 py-3 text-sm outline-none focus:border-white transition-colors placeholder:text-zinc-600 uppercase tracking-widest text-[11px]"
              />
            </div>
            <div className="relative group">
              <input 
                type="email" 
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Email Address"
                className="w-full bg-transparent border-b border-zinc-800 py-3 text-sm outline-none focus:border-white transition-colors placeholder:text-zinc-600 uppercase tracking-widest text-[11px]"
              />
            </div>
            <div className="relative group">
              <input 
                type="password" 
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Password"
                className="w-full bg-transparent border-b border-zinc-800 py-3 text-sm outline-none focus:border-white transition-colors placeholder:text-zinc-600 uppercase tracking-widest text-[11px]"
              />
            </div>
          </div>

          <div className="space-y-4">
            <p className="text-[9px] text-zinc-600 uppercase leading-relaxed tracking-widest text-center">
              By creating an account, you agree to our <a href="#" className="underline">Terms</a> and <a href="#" className="underline">Privacy Policy</a>.
            </p>
            <button 
              type="submit"
              disabled={isLoading}
              className="w-full bg-white text-black py-4 text-[11px] font-bold tracking-[0.3em] uppercase hover:bg-zinc-200 transition-all disabled:opacity-50"
            >
              {isLoading ? 'Creating Account...' : 'Join Now'}
            </button>
          </div>
        </form>

        {/* Divider */}
        <div className="relative flex items-center">
          <div className="flex-grow border-t border-zinc-900"></div>
          <span className="flex-shrink mx-4 text-[9px] text-zinc-600 uppercase tracking-widest">Or sign up with</span>
          <div className="flex-grow border-t border-zinc-900"></div>
        </div>

        {/* Google Signup */}
        <button 
          onClick={handleGoogleClick}
          disabled={isLoading}
          className="w-full border border-zinc-800 flex items-center justify-center space-x-3 py-4 hover:bg-zinc-900 transition-all group"
        >
          <svg className="w-4 h-4" viewBox="0 0 24 24">
            <path
              fill="currentColor"
              d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
            />
            <path
              fill="currentColor"
              d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
            />
            <path
              fill="currentColor"
              d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z"
            />
            <path
              fill="currentColor"
              d="M12 5.38c1.62 0 3.06.56 4.21 1.66l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
            />
          </svg>
          <span className="text-[11px] font-bold tracking-[0.2em] uppercase">Google Account</span>
        </button>

        {/* Footer */}
        <div className="text-center pt-4">
          <p className="text-[10px] text-zinc-500 uppercase tracking-widest">
            Already have an account? <Link to="/login" className="text-white hover:underline ml-1">Log in</Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Register;
