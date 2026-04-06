import React from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { LogOut, Shield, User } from "lucide-react";

export default function Dashboard() {
  const { logout, token } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login", { replace: true });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-950 via-gray-900 to-black text-white relative overflow-hidden">


      <div className="absolute top-[-100px] left-[-100px] w-[300px] h-[300px] bg-purple-600/20 blur-[120px] rounded-full"></div>
      <div className="absolute bottom-[-100px] right-[-100px] w-[300px] h-[300px] bg-indigo-600/20 blur-[120px] rounded-full"></div>

    
      <nav className="flex items-center justify-between px-6 py-4 backdrop-blur-xl bg-white/5 border-b border-white/10 sticky top-0 z-10">
        <div className="flex items-center gap-2">
          <Shield className="w-5 h-5 text-indigo-400" />
          <span className="text-lg font-semibold tracking-wide">
            BroCode
          </span>
        </div>

        <button
          onClick={handleLogout}
          className="flex items-center gap-2 px-4 py-2 text-sm rounded-lg bg-white/10 hover:bg-white/20 hover:scale-105 transition-all duration-200"
        >
          <LogOut className="w-4 h-4" />
          Logout
        </button>
      </nav>

   
      <main className="flex items-center justify-center px-4 py-12 relative z-10">
        <div className="w-full max-w-md p-8 rounded-3xl bg-white/5 backdrop-blur-2xl border border-white/10 shadow-2xl text-center hover:shadow-indigo-500/10 transition-all duration-300">

     
          <div className="w-16 h-16 mx-auto flex items-center justify-center rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 shadow-lg shadow-indigo-500/30">
            <User className="w-7 h-7 text-white" />
          </div>

        
          <h1 className="mt-5 text-2xl font-semibold tracking-tight">
            Welcome back
          </h1>

        
          <p className="mt-2 text-sm text-gray-400 leading-relaxed">
            You're securely inside your dashboard. Everything is protected and running smoothly.
          </p>

      
          <div className="mt-6 p-3 rounded-lg bg-black/40 border border-white/10 text-xs text-gray-400 break-all font-mono">
            {token ? token.slice(0, 18) + "..." : "No token available"}
          </div>

    
          <button
            onClick={handleLogout}
            className="mt-6 w-full flex items-center justify-center gap-2 py-2.5 rounded-lg bg-gradient-to-r from-indigo-600 to-purple-600 hover:opacity-90 transition-all duration-200 font-medium shadow-lg shadow-indigo-500/20"
          >
            <LogOut className="w-4 h-4" />
            Sign out
          </button>
        </div>
      </main>
    </div>
  );
}
