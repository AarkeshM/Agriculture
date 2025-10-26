import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Mail, Lock, Eye, EyeOff, BrainCircuit, TrendingUp, Ship, Link2, ArrowLeft, Globe } from 'lucide-react'; // Added Globe

/* --- Animation Styles --- */
// ... (AnimationStyles component remains the same)
const AnimationStyles = () => (
  <style>{`
    @keyframes subtle-fade-in-scale {
      from {
        opacity: 0;
        transform: scale(0.95);
      }
      to {
        opacity: 1;
        transform: scale(1);
      }
    }

    @keyframes shake {
      0%, 100% { transform: translateX(0); }
      25% { transform: translateX(-5px); }
      50% { transform: translateX(5px); }
      75% { transform: translateX(-5px); }
    }

    .animate-fade-in-scale {
      animation: subtle-fade-in-scale 0.5s ease-out forwards;
    }
    
    .animate-shake {
      animation: shake 0.4s ease-in-out forwards;
    }
    
    /* Subtle pulse for background icons */
    .animate-subtle-pulse {
      animation: pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite;
    }
    
    @keyframes pulse {
      0%, 100% {
        opacity: 0.1;
      }
      50% {
        opacity: 0.3;
      }
    }
  `}</style>
);

// --- Multilingual Support ---
const translations = {
  en: {
    backToHome: 'Back to Home',
    welcomeBack: 'Welcome Back',
    signInPrompt: 'Sign in to access your dashboard.',
    emailLabel: 'Email Address',
    emailPlaceholder: 'you@example.com',
    passwordLabel: 'Password',
    forgotPassword: 'Forgot password?',
    signInButton: 'Sign in',
    noAccount: "Don't have an account?",
    requestAccess: 'Request Access',
    invalidLogin: 'Invalid email or password. (Hint: admin@oilseed.ai / password123)',
    brandingTitle: 'Data-Driven. Farmer-Focused.',
    brandingSubtitle: 'Our platform connects the entire value chain, from seed to shelf, using the power of AI and Blockchain.',
  },
  ta: {
    backToHome: 'முகப்புக்குச் செல்',
    welcomeBack: 'மீண்டும் வருக',
    signInPrompt: 'உங்கள் கட்டுப்பாட்டு அறையை அணுக உள்நுழைக.',
    emailLabel: 'மின்னஞ்சல் முகவரி',
    emailPlaceholder: 'you@example.com',
    passwordLabel: 'கடவுச்சொல்',
    forgotPassword: 'கடவுச்சொல்லை மறந்து விட்டீர்களா?',
    signInButton: 'உள்நுழைக',
    noAccount: 'கணக்கு இல்லையா?',
    requestAccess: 'அணுகலைக் கோருக',
    invalidLogin: 'தவறான மின்னஞ்சல் அல்லது கடவுச்சொல். (குறிப்பு: admin@oilseed.ai / password123)',
    brandingTitle: 'தரவு உந்துதல். விவசாயி கவனம்.',
    brandingSubtitle: 'எங்கள் தளம் AI மற்றும் Blockchain சக்தியைப் பயன்படுத்தி, விதை முதல் அலமாரி வரை முழு மதிப்புச் சங்கிலியையும் இணைக்கிறது.',
  }
};


export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isMounted, setIsMounted] = useState(false);
  const [lang, setLang] = useState('en'); // Add language state
  const navigate = useNavigate();
  const t = translations[lang]; // Get translations for current language

  // Trigger load-in animation
  useEffect(() => {
    setIsMounted(true);
  }, []);

  const handleLogin = (e) => {
    e.preventDefault();
    setError('');

    // --- Mock Login Logic ---
    if (email === 'admin@oilseed.ai' && password === 'password123') {
      console.log('Login successful');
      navigate('/dashboard');
    } else {
      setError(t.invalidLogin); // Use translated error
    }
  };

  // Toggle Language Function
  const toggleLanguage = () => {
    setLang(lang === 'en' ? 'ta' : 'en');
  };

  return (
    <>
      <AnimationStyles />
      <div className="min-h-screen w-full bg-white md:grid md:grid-cols-2 overflow-hidden relative">
        
        {/* --- Top Bar with Back and Language --- */}
        <div className="absolute top-6 left-6 z-20 flex items-center space-x-4">
          <button
            onClick={() => navigate('/')}
            className="flex items-center space-x-2 text-sm font-medium text-gray-600 hover:text-green-700 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>{t.backToHome}</span>
          </button>
          {/* Language Toggle Button */}
          <button 
            onClick={toggleLanguage}
            className="flex items-center space-x-1 text-sm font-medium text-gray-600 hover:text-green-700 transition-colors"
            title="Toggle Language"
          >
            <Globe className="w-4 h-4" />
            <span>{lang === 'en' ? 'EN' : 'த'}</span>
          </button>
        </div>


        {/* --- Form Panel (Left) --- */}
        <div className="flex flex-col items-center justify-center min-h-screen p-4 sm:p-8 bg-white">
          <div className={`max-w-md w-full ${isMounted ? 'animate-fade-in-scale' : 'opacity-0'}`}>
            <div 
              className="flex justify-start items-center space-x-2 mb-8 cursor-pointer mt-16 md:mt-0" // Adjusted margin top
              onClick={() => navigate('/')}
            >
              <svg className="w-10 h-10 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z" /></svg>
              <span className="font-bold text-2xl text-gray-800">Oilseed.AI</span>
            </div>
            
            <h2 className="text-3xl font-bold text-gray-900 mb-2">{t.welcomeBack}</h2>
            <p className="text-gray-600 mb-8">{t.signInPrompt}</p>
            
            <form onSubmit={handleLogin} className="space-y-5">
              {/* Email Field */}
              <div className="group">
                <label 
                  htmlFor="email" 
                  className="block text-sm font-medium text-gray-700 mb-1"
                >
                  {t.emailLabel}
                </label>
                <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-green-600 transition-colors">
                    <Mail className="w-5 h-5" />
                  </span>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="pl-10 pr-4 block w-full px-3 py-2.5 border border-gray-300 rounded-lg shadow-sm placeholder-gray-400 transition-all
                                 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent
                                 sm:text-sm"
                    placeholder={t.emailPlaceholder}
                  />
                </div>
              </div>

              {/* Password Field */}
              <div className="group">
                <div className="flex justify-between items-center mb-1">
                  <label 
                    htmlFor="password" 
                    className="block text-sm font-medium text-gray-700"
                  >
                    {t.passwordLabel}
                  </label>
                  <a href="#" className="text-sm text-green-600 hover:text-green-500 hover:underline">
                    {t.forgotPassword}
                  </a>
                </div>
                <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-green-600 transition-colors">
                    <Lock className="w-5 h-5" />
                  </span>
                  <input
                    id="password"
                    name="password"
                    type={showPassword ? 'text' : 'password'}
                    autoComplete="current-password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="pl-10 pr-10 block w-full px-3 py-2.5 border border-gray-300 rounded-lg shadow-sm placeholder-gray-400 transition-all
                                 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent
                                 sm:text-sm"
                    placeholder="••••••••"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-green-600"
                    aria-label={showPassword ? "Hide password" : "Show password"}
                  >
                    {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                  </button>
                </div>
              </div>

              {/* Error Message */}
              {error && (
                <p 
                  key={error} // Re-trigger animation on error change
                  className="text-sm text-red-600 text-center p-2 bg-red-50 rounded-lg animate-shake"
                >
                  {error}
                </p>
              )}

              {/* Submit Button */}
              <div>
                <button
                  type="submit"
                  className="w-full flex justify-center py-3 px-4 border border-transparent rounded-lg shadow-lg text-sm font-medium text-white 
                               bg-green-600 hover:bg-green-700 
                               focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500
                               transition-all duration-300 ease-in-out
                               transform hover:-translate-y-0.5 active:scale-[0.98]
                               hover:shadow-green-500/30"
                >
                  {t.signInButton}
                </button>
              </div>
            </form>
            
            <p className="mt-8 text-center text-sm text-gray-500">
              {t.noAccount}{' '}
              <a href="#" className="font-medium text-green-600 hover:text-green-500 hover:underline">
                {t.requestAccess}
              </a>
            </p>
          </div>
        </div>

        {/* --- Branding Panel (Right) --- */}
        <div className="hidden md:flex flex-col items-center justify-center bg-gradient-to-br from-green-600 to-green-800 p-12 text-white relative overflow-hidden">
          
          {/* Background Icon Cluster */}
          <div className="relative w-64 h-64 flex items-center justify-center">
            <BrainCircuit className="w-32 h-32 text-white opacity-20" />
            <TrendingUp className="w-12 h-12 text-white absolute top-0 left-0 animate-subtle-pulse" style={{ animationDelay: '0s' }} />
            <Ship className="w-12 h-12 text-white absolute top-0 right-0 animate-subtle-pulse" style={{ animationDelay: '1s' }} />
            <Link2 className="w-12 h-12 text-white absolute bottom-0 left-0 animate-subtle-pulse" style={{ animationDelay: '2s' }} />
            <Mail className="w-12 h-12 text-white absolute bottom-0 right-0 animate-subtle-pulse" style={{ animationDelay: '3s' }} />
          </div>

          <h2 className="text-3xl font-bold text-center mt-8">
            {t.brandingTitle}
          </h2>
          <p className="text-lg text-green-100 text-center mt-4 max-w-sm">
            {t.brandingSubtitle}
          </p>
        </div>

      </div>
    </>
  );
}

