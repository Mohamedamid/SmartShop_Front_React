import { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { User, Lock, Loader2, ShoppingCart, ArrowRight, Eye, EyeOff } from 'lucide-react';
import toast from 'react-hot-toast';

const Login = () => {
  const navigate = useNavigate();
  const { login } = useAuth();
  
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    await new Promise(r => setTimeout(r, 800));

    const success = await login(username, password);
    
    if (success) {
      toast.success(
        <div className="flex flex-col">
          <span className="font-bold text-base">Connexion Réussie</span>
          <span className="text-xs text-slate-400 mt-1">Bienvenue sur votre Dashboard !</span>
        </div>,
        {
          style: {
            background: 'rgba(30, 41, 59, 0.95)',
            color: '#fff',
            border: '1px solid #f97316',
            borderRadius: '12px',
            padding: '16px',
            boxShadow: '0 10px 15px -3px rgba(249, 115, 22, 0.2)',
            backdropFilter: 'blur(10px)',
          },
          iconTheme: { primary: '#f97316', secondary: '#fff' },
          duration: 4000,
        }
      );
      navigate('/');
    } else {
      toast.error(
        <div className="flex flex-col">
          <span className="font-bold text-base">Accès Refusé</span>
          <span className="text-xs text-slate-400 mt-1">Vérifiez vos informations.</span>
        </div>,
        {
          style: {
            background: 'rgba(30, 41, 59, 0.95)',
            color: '#fff',
            border: '1px solid #ef4444',
            borderRadius: '12px',
            padding: '16px',
            boxShadow: '0 10px 15px -3px rgba(239, 68, 68, 0.2)',
          },
          iconTheme: { primary: '#ef4444', secondary: '#fff' },
          duration: 5000,
        }
      );
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center p-4 relative overflow-hidden">
      
      {/* --- ZONE CSS CUSTOM (ANIMATIONS) --- */}
      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-10px); }
        }
        @keyframes blob {
          0% { transform: translate(0px, 0px) scale(1); }
          33% { transform: translate(30px, -50px) scale(1.1); }
          66% { transform: translate(-20px, 20px) scale(0.9); }
          100% { transform: translate(0px, 0px) scale(1); }
        }
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-blob { animation: blob 7s infinite; }
        .animation-delay-2000 { animation-delay: 2s; }
        .animate-float { animation: float 3s ease-in-out infinite; }
        .animate-fade-in-up { animation: fadeInUp 0.8s ease-out; }
      `}</style>

      {/* Background Effects (Animated) */}
      <div className="absolute top-[-10%] left-[-10%] w-96 h-96 bg-orange-600/20 rounded-full blur-3xl pointer-events-none animate-blob"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-96 h-96 bg-amber-600/10 rounded-full blur-3xl pointer-events-none animate-blob animation-delay-2000"></div>

      {/* Main Card (Fade In Up) */}
      <div className="w-full max-w-md bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl overflow-hidden relative z-10 animate-fade-in-up">
        
        {/* Header */}
        <div className="p-8 text-center border-b border-slate-800 bg-slate-900/50 backdrop-blur">
          {/* Logo (Floating Animation) */}
          <div className="w-16 h-16 bg-gradient-to-br from-orange-500 to-amber-500 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg shadow-orange-500/20 transform rotate-3 animate-float">
            <ShoppingCart className="text-white h-8 w-8" />
          </div>
          <h2 className="text-3xl font-bold text-white tracking-wide">
            Smart<span className="text-orange-500">Shop</span>
          </h2>
          <p className="text-slate-400 mt-2 text-sm">Panel Administrateur</p>
        </div>

        {/* Formulaire */}
        <div className="p-8 space-y-6">
          <form onSubmit={handleLogin}>
            
            {/* Username */}
            <div className="mb-5 group">
              <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2 transition-colors group-focus-within:text-orange-500">
                Utilisateur
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <User className="h-5 w-5 text-slate-500 group-focus-within:text-orange-500 transition-colors duration-300" />
                </div>
                <input
                  type="text"
                  required
                  className="block w-full pl-10 pr-3 py-3 bg-slate-950 border border-slate-800 rounded-xl text-slate-200 placeholder-slate-600 focus:outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500 transition-all duration-300"
                  placeholder="admin"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                />
              </div>
            </div>

            {/* Password */}
            <div className="mb-8 group">
              <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2 transition-colors group-focus-within:text-orange-500">
                Mot de passe
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Lock className="h-5 w-5 text-slate-500 group-focus-within:text-orange-500 transition-colors duration-300" />
                </div>
                
                <input
                  type={showPassword ? "text" : "password"} 
                  required
                  className="block w-full pl-10 pr-10 py-3 bg-slate-950 border border-slate-800 rounded-xl text-slate-200 placeholder-slate-600 focus:outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500 transition-all duration-300"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute inset-y-0 right-0 pr-3 flex items-center cursor-pointer text-slate-500 hover:text-orange-500 transition-colors focus:outline-none"
                >
                  {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                </button>
              </div>
            </div>

            {/* Submit Button (Hover Scale Effect) */}
            <button
              type="submit"
              disabled={isLoading}
              className={`w-full flex items-center justify-center cursor-pointer py-3.5 px-4 rounded-xl font-bold text-white shadow-lg transition-all duration-300 transform
                ${isLoading 
                  ? 'bg-slate-800 cursor-not-allowed text-slate-500' 
                  : 'bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 hover:shadow-orange-500/40 hover:scale-[1.02] active:scale-[0.98]'
                }`}
            >
              {isLoading ? (
                <>
                  <Loader2 className="animate-spin -ml-1 mr-2 h-5 w-5" />
                  Connexion...
                </>
              ) : (
                <>
                  Se connecter
                  <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                </>
              )}
            </button>
          </form>
        </div>
        
        <div className="px-8 py-4 bg-slate-950/50 border-t border-slate-800 text-center">
          <p className="text-xs text-slate-500">© 2026 SmartShop - Version 1.0</p>
        </div>
      </div>
    </div>
  );
};

export default Login;