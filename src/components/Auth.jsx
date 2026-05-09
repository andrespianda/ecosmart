import React, { useState } from 'react';
import { motion } from 'motion/react';
import { User, Mail, ChevronRight, CheckCircle2 } from 'lucide-react';

export function Auth({ user, onRegister }) {
  const [formData, setFormData] = useState({ name: '', nick: '', email: '', password: '' });
  const [registered, setRegistered] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    // Aquí se enviaría a MongoDB
    onRegister(formData.nick || formData.name);
    setRegistered(true);
  };

  if (registered || user) {
    return (
      <div className="bg-slate-900/50 backdrop-blur-xl border border-emerald-500/20 p-12 rounded-[2.5rem] text-center max-w-4xl mx-auto">
        <CheckCircle2 className="w-16 h-16 text-emerald-400 mx-auto mb-6" />
        <h2 className="text-3xl font-bold mb-4 italic uppercase tracking-tighter">¡Registro Exitoso!</h2>
        <p className="text-slate-400 mb-8 max-w-md mx-auto">
          Ya eres parte de <span className="text-emerald-400 font-bold">EcoSmart</span>. 
          Ahora puedes usar tu <span className="text-white font-mono">Nick</span> en cualquier basurero inteligente para empezar a sumar puntos.
        </p>
        <div className="flex justify-center">
          <div className="px-8 py-3 bg-white/5 border border-white/10 text-emerald-400 font-mono rounded-full text-sm">
            Tu Usuario: @{formData.nick || user?.name}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
      <div>
        <h2 className="text-5xl font-black mb-6 italic tracking-tighter uppercase">ÚNETE A LA REVOLUCIÓN</h2>
        <p className="text-slate-400 text-lg leading-relaxed mb-8">
          Registra tu cuenta hoy mismo. Solo necesitas un Nick para activar los basureros inteligentes y convertir tu reciclaje en valor real.
        </p>
        
        <ul className="space-y-4">
          {['Activación inmediata con Nick', 'Sincronización con basureros IoT', 'Panel de puntos acumulados', 'Validación única en base de datos'].map((item) => (
            <li key={item} className="flex items-center gap-3 text-sm text-slate-300">
              <div className="w-5 h-5 rounded-full bg-emerald-500/20 flex items-center justify-center">
                <div className="w-2 h-2 rounded-full bg-emerald-500" />
              </div>
              {item}
            </li>
          ))}
        </ul>
      </div>

      <div className="glass-card rounded-[2.5rem] p-10 shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/10 blur-3xl -translate-y-1/2 translate-x-1/2" />

        <div className="mb-10 border-b border-white/5">
          <h3 className="pb-4 text-sm font-bold uppercase tracking-widest text-emerald-400">Formulario de Registro</h3>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <label className="text-[10px] uppercase font-bold text-slate-500 tracking-[0.2em] ml-1">Nombre Completo</label>
            <div className="relative">
              <User className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-600" />
              <input 
                type="text" 
                value={formData.name}
                onChange={(e) => setFormData({...formData, name: e.target.value})}
                placeholder="Tu nombre"
                className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-12 pr-4 focus:ring-2 focus:ring-emerald-500/20 outline-none transition-all placeholder:text-slate-700 text-white"
                required
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-[10px] uppercase font-bold text-slate-500 tracking-[0.2em] ml-1">Nick de Usuario (Para el basurero)</label>
            <div className="relative">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-emerald-500 font-bold flex items-center">@</span>
              <input 
                type="text" 
                value={formData.nick}
                onChange={(e) => setFormData({...formData, nick: e.target.value})}
                placeholder="ej: eco_warrior"
                className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-12 pr-4 focus:ring-2 focus:ring-emerald-500/20 outline-none transition-all placeholder:text-slate-700 text-white"
                required
              />
            </div>
            <p className="text-[10px] text-slate-600 italic">Este es el código que ingresarás en el basurero físico.</p>
          </div>

          <div className="space-y-2">
            <label className="text-[10px] uppercase font-bold text-slate-500 tracking-[0.2em] ml-1">Email</label>
            <div className="relative">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-600" />
              <input 
                type="email" 
                value={formData.email}
                onChange={(e) => setFormData({...formData, email: e.target.value})}
                placeholder="tu@correo.com"
                className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-12 pr-4 focus:ring-2 focus:ring-emerald-500/20 outline-none transition-all placeholder:text-slate-700 text-white"
                required
              />
            </div>
          </div>

          <button className="w-full bg-emerald-500 hover:bg-emerald-400 text-black font-extrabold py-5 rounded-2xl flex items-center justify-center gap-2 transition-all hover:scale-[1.02] active:scale-95 group shadow-lg shadow-emerald-500/20">
            FINALIZAR REGISTRO
            <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>
        </form>
      </div>
    </div>
  );
}
