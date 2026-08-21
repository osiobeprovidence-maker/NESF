import React from "react";
import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useStore } from '../../lib/store';

export default function Register() {
  const navigate = useNavigate();
  const { registerUser, registerPlayer, states } = useStore();
  
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    // User Data
    email: '',
    password: '',
    fullName: '',
    // Player Data
    registerAsPlayer: true,
    gamerTag: '',
    state: states[0]?.name || 'Lagos',
    primaryGame: 'EA SPORTS FC',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (step === 1 && formData.registerAsPlayer) {
      setStep(2);
      return;
    }
    
    // Complete registration
    registerUser({
      email: formData.email,
      fullName: formData.fullName,
      role: 'USER',
    });
    
    if (formData.registerAsPlayer) {
      registerPlayer({
        userId: 'temp', // in a real app, this would be the newly created user ID
        gamerTag: formData.gamerTag,
        state: formData.state,
        primaryGame: formData.primaryGame,
      });
    }
    
    navigate('/players');
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? (e.target as HTMLInputElement).checked : value
    }));
  };

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-xl w-full bg-white p-8 border border-slate-200 shadow-sm rounded-sm">
        
        <div className="text-center mb-8">
          <div className="w-12 h-12 bg-green-700 text-white flex items-center justify-center font-bold text-2xl mx-auto rounded-sm mb-4">
            N
          </div>
          <h2 className="text-3xl font-bold text-slate-900 tracking-tight">Join NESF</h2>
          <p className="mt-2 text-slate-600">Register for the national esports platform.</p>
        </div>
        
        {/* Progress */}
        {formData.registerAsPlayer && (
           <div className="flex items-center justify-center mb-8 gap-2">
             <div className={`w-3 h-3 rounded-full ${step >= 1 ? 'bg-green-600' : 'bg-slate-200'}`}></div>
             <div className={`w-12 h-1 ${step >= 2 ? 'bg-green-600' : 'bg-slate-200'}`}></div>
             <div className={`w-3 h-3 rounded-full ${step >= 2 ? 'bg-green-600' : 'bg-slate-200'}`}></div>
           </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          {step === 1 && (
            <div className="space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-300">
              <h3 className="text-lg font-bold text-slate-900 mb-4 border-b border-slate-100 pb-2">Account Details</h3>
              
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1" htmlFor="fullName">Full Name</label>
                <input
                  type="text"
                  id="fullName"
                  name="fullName"
                  required
                  value={formData.fullName}
                  onChange={handleChange}
                  className="w-full px-3 py-2 border border-slate-300 rounded-sm focus:outline-none focus:ring-2 focus:ring-green-600 focus:border-transparent"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1" htmlFor="email">Email Address</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full px-3 py-2 border border-slate-300 rounded-sm focus:outline-none focus:ring-2 focus:ring-green-600 focus:border-transparent"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1" htmlFor="password">Password</label>
                <input
                  type="password"
                  id="password"
                  name="password"
                  required
                  value={formData.password}
                  onChange={handleChange}
                  className="w-full px-3 py-2 border border-slate-300 rounded-sm focus:outline-none focus:ring-2 focus:ring-green-600 focus:border-transparent"
                />
              </div>
              
              <div className="pt-4 border-t border-slate-100 mt-6">
                <label className="flex items-center">
                  <input
                    type="checkbox"
                    name="registerAsPlayer"
                    checked={formData.registerAsPlayer}
                    onChange={handleChange}
                    className="h-4 w-4 text-green-600 focus:ring-green-500 border-slate-300 rounded"
                  />
                  <span className="ml-2 block text-sm text-slate-900 font-medium">I want to register as an Esports Athlete</span>
                </label>
                <p className="ml-6 text-xs text-slate-500 mt-1">Select this to create your public player profile and receive a NESF ID.</p>
              </div>
              
              <div className="pt-6">
                <button
                  type="submit"
                  className="w-full flex justify-center py-2.5 px-4 border border-transparent text-sm font-medium rounded-sm text-white bg-slate-900 hover:bg-slate-800 transition-colors"
                >
                  {formData.registerAsPlayer ? 'Next Step: Player Profile' : 'Complete Registration'}
                </button>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-4 animate-in fade-in slide-in-from-right-4 duration-300">
              <h3 className="text-lg font-bold text-slate-900 mb-4 border-b border-slate-100 pb-2">Player Profile</h3>
              
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1" htmlFor="gamerTag">Gamer Tag (In-Game Name)</label>
                <input
                  type="text"
                  id="gamerTag"
                  name="gamerTag"
                  required
                  value={formData.gamerTag}
                  onChange={handleChange}
                  className="w-full px-3 py-2 border border-slate-300 rounded-sm focus:outline-none focus:ring-2 focus:ring-green-600 focus:border-transparent"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1" htmlFor="primaryGame">Primary Game</label>
                <select
                  id="primaryGame"
                  name="primaryGame"
                  required
                  value={formData.primaryGame}
                  onChange={handleChange}
                  className="w-full px-3 py-2 border border-slate-300 rounded-sm focus:outline-none focus:ring-2 focus:ring-green-600 focus:border-transparent"
                >
                  <option value="EA SPORTS FC">EA SPORTS FC</option>
                  <option value="eFootball">eFootball</option>
                  <option value="Call of Duty Mobile">Call of Duty Mobile</option>
                  <option value="PUBG Mobile">PUBG Mobile</option>
                  <option value="Valorant">Valorant</option>
                  <option value="Free Fire">Free Fire</option>
                  <option value="Tekken">Tekken</option>
                  <option value="Street Fighter">Street Fighter</option>
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1" htmlFor="state">State Association</label>
                <select
                  id="state"
                  name="state"
                  required
                  value={formData.state}
                  onChange={handleChange}
                  className="w-full px-3 py-2 border border-slate-300 rounded-sm focus:outline-none focus:ring-2 focus:ring-green-600 focus:border-transparent"
                >
                  {states.map(state => (
                    <option key={state.id} value={state.name}>{state.name}</option>
                  ))}
                </select>
              </div>
              
              <div className="flex gap-4 pt-6">
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="w-1/3 flex justify-center py-2.5 px-4 border border-slate-300 text-sm font-medium rounded-sm text-slate-700 bg-white hover:bg-slate-50 transition-colors"
                >
                  Back
                </button>
                <button
                  type="submit"
                  className="w-2/3 flex justify-center py-2.5 px-4 border border-transparent text-sm font-medium rounded-sm text-white bg-green-700 hover:bg-green-800 transition-colors"
                >
                  Submit Application
                </button>
              </div>
              
              <p className="text-xs text-center text-slate-500 mt-4">
                By submitting this application, you agree to the NESF Code of Conduct. Your profile will require verification before appearing on the national registry.
              </p>
            </div>
          )}
          
          {step === 1 && (
            <div className="text-center mt-4 border-t border-slate-100 pt-6">
              <p className="text-sm text-slate-600">
                Already have an account? <Link to="/login" className="font-semibold text-green-700 hover:underline">Sign in</Link>
              </p>
            </div>
          )}
        </form>
      </div>
    </div>
  );
}
