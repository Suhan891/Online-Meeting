import React, { useState } from 'react';
import { Mail, Lock, User, Eye, EyeOff, ArrowRight, Github, Chrome } from 'lucide-react';

const AuthPage = () => {
  const [isLogin, setIsLogin] = useState(true); // Toggle between Login and Signup
  const [showPassword, setShowPassword] = useState(false);

  const [username,setUserName] = useState("");
  const [password,setpassword] = useState("");
  const [name,setName] = useState("");

  const [error,setError] = useState("")
  const [open,setOpen] = useState(false)

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white flex items-center justify-center p-4 font-sans selection:bg-orange-500 selection:text-white relative overflow-hidden">
      
      {/* --- Background Gradient Blob (Consistent with Landing Page) --- */}
      <div className="absolute top-[-20%] right-[-10%] w-[600px] h-[600px] bg-purple-900/20 rounded-full blur-3xl pointer-events-none animate-pulse"></div>
      <div className="absolute bottom-[-20%] left-[-10%] w-[500px] h-[500px] bg-orange-900/10 rounded-full blur-3xl pointer-events-none"></div>

      {/* --- Auth Card --- */}
      <div className="w-full max-w-md bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-8 shadow-2xl relative z-10">
        
        {/* Header */}
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold mb-2">
            {isLogin ? 'Welcome Back' : 'Create Account'}
          </h2>
          <p className="text-gray-400 text-sm">
            {isLogin 
              ? 'Enter your credentials to access your account' 
              : 'Sign up to start connecting with loved ones'}
          </p>
        </div>

        {/* Form Fields */}
        <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>
          
          {/* UserName Field (Signup Only) */}
          
            <div className="space-y-1 animate-in fade-in slide-in-from-bottom-4 duration-300">
              <label className="text-xs font-medium text-gray-400 ml-1">UserName</label>
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <User size={18} className="text-gray-500 group-focus-within:text-orange-500 transition-colors" />
                </div>
                <input 
                  type="text"
                  value={username} 
                  onChange={(e) => setUserName(e.target.value)}
                  placeholder="Enter Username" 
                  className="w-full pl-10 pr-4 py-3 bg-black/40 border border-white/10 rounded-xl focus:border-orange-500 focus:ring-1 focus:ring-orange-500 outline-none transition-all text-sm placeholder:text-gray-600"
                />
              </div>
            </div>
          

          {/* Name Field */}
          {!isLogin && ( <div className="space-y-1">
            <label className="text-xs font-medium text-gray-400 ml-1">Name</label>
            <div className="relative group">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Mail size={18} className="text-gray-500 group-focus-within:text-orange-500 transition-colors" />
              </div>
              <input 
                type="text" 
                value={name}
                onChange={(e)=> setName(e.target.value)}
                placeholder="Enter name" 
                className="w-full pl-10 pr-4 py-3 bg-black/40 border border-white/10 rounded-xl focus:border-orange-500 focus:ring-1 focus:ring-orange-500 outline-none transition-all text-sm placeholder:text-gray-600"
              />
            </div>
          </div>)}

          {/* Password Field */}
          <div className="space-y-1">
            <div className="flex justify-between items-center ml-1">
              <label className="text-xs font-medium text-gray-400">Password</label>
              {isLogin && <a href="#" className="text-xs text-orange-500 hover:text-orange-400">Forgot?</a>}
            </div>
            <div className="relative group">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Lock size={18} className="text-gray-500 group-focus-within:text-orange-500 transition-colors" />
              </div>
              <input 
                type={showPassword ? "text" : "password"} 
                placeholder="••••••••"
                value={password}
                onChange={(e)=> setpassword(e.target.value)} 
                className="w-full pl-10 pr-10 py-3 bg-black/40 border border-white/10 rounded-xl focus:border-orange-500 focus:ring-1 focus:ring-orange-500 outline-none transition-all text-sm placeholder:text-gray-600"
              />
              <button 
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-500 hover:text-white cursor-pointer"
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
          </div>

          {/* Submit Button */}
          <button className="w-full bg-orange-500 hover:bg-orange-600 text-white font-bold py-3.5 rounded-xl transition-all shadow-lg hover:shadow-orange-500/20 active:scale-[0.98] flex items-center justify-center gap-2 mt-2">
            {isLogin ? 'Sign In' : 'Create Account'}
            <ArrowRight size={18} />
          </button>
        </form>

        {/* Divider */}
        <div className="relative my-8">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-white/10"></div>
          </div>
          <div className="relative flex justify-center text-xs uppercase">
            <span className="bg-[#121212] px-2 text-gray-500">Or continue with</span>
          </div>
        </div>

        {/* Social Buttons */}
        <div className="grid grid-cols-2 gap-4">
          <button className="flex items-center justify-center gap-2 bg-white/5 hover:bg-white/10 border border-white/10 p-2.5 rounded-xl transition-all">
            <Chrome size={18} />
            <span className="text-sm font-medium">Google</span>
          </button>
          <button className="flex items-center justify-center gap-2 bg-white/5 hover:bg-white/10 border border-white/10 p-2.5 rounded-xl transition-all">
            <Github size={18} />
            <span className="text-sm font-medium">Github</span>
          </button>
        </div>

        {/* Footer Toggle */}
        <div className="mt-8 text-center">
          <p className="text-gray-400 text-sm">
            {isLogin ? "Don't have an account? " : "Already have an account? "}
            <button 
              onClick={() => setIsLogin(!isLogin)}
              className="text-orange-500 font-semibold hover:text-orange-400 transition-colors cursor-pointer"
            >
              {isLogin ? 'Register' : 'Log In'}
            </button>
          </p>
        </div>

      </div>
    </div>
  );
};

export default AuthPage;