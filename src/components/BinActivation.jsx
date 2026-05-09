import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Zap, ChevronRight, CheckCircle2, ArrowLeft, AlertCircle, User, Mail, X } from 'lucide-react';
import { Link } from 'react-router-dom';

export function BinActivation({ onUpdatePoints }) {
  const [nick, setNick] = useState('');
  const [status, setStatus] = useState('idle'); // idle, activating, success
  const [showModal, setShowModal] = useState(false);
  const [modalView, setModalView] = useState('error'); // error, register
  const [registerData, setRegisterData] = useState({ name: '', nick: '', email: '' });

  const handleActivate = (e) => {
    e.preventDefault();
    if (!nick) return;
    
    setStatus('activating');
    
    // Simulación: el nick "test" siempre falla para mostrar el nuevo flujo
    // O si el nick no coincide con el guardado en localStorage (en un caso real sería MongoDB)
    const savedUser = JSON.parse(localStorage.getItem('ecosmart_user') || '{}');
    
    setTimeout(() => {
      if (nick.toLowerCase() === savedUser.name?.toLowerCase()) {
        setStatus('success');
        onUpdatePoints(50);
      } else {
        setStatus('idle');
        setModalView('error');
        setShowModal(true);
      }
    }, 1500);
  };

  const handleModalRegister = (e) => {
    e.preventDefault();
    setStatus('activating');
    setShowModal(false);
    
    // Simulamos registro en DB
    setTimeout(() => {
      setNick(registerData.nick);
      setStatus('success');
      onUpdatePoints(50);
      // Guardamos el nuevo usuario localmente
      localStorage.setItem('ecosmart_user', JSON.stringify({ name: registerData.nick, points: 50 }));
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-[#020617] text-white flex items-center justify-center p-6 font-sans relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 left-0 w-full h-full opacity-30 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-emerald-500/10 rounded-full blur-[120px]" />
      </div>

      <div className="max-w-md w-full relative z-10">
        <Link to="/" className="inline-flex items-center gap-2 text-slate-500 hover:text-white transition-colors mb-8 text-xs font-bold uppercase tracking-widest">
          <ArrowLeft className="w-4 h-4" /> Volver a la Web
        </Link>

        <div className="glass-card rounded-[2.5rem] p-10 border-white/5 relative overflow-hidden">
          <AnimatePresence mode="wait">
            {status === 'idle' || status === 'activating' ? (
              <motion.div
                key="form"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
              >
                <div className="w-16 h-16 bg-emerald-500/10 rounded-2xl flex items-center justify-center mb-8 mx-auto">
                  <Zap className={`w-8 h-8 text-emerald-400 ${status === 'activating' ? 'animate-pulse' : ''}`} />
                </div>

                <div className="text-center mb-10">
                  <h1 className="text-2xl font-black italic uppercase tracking-tighter mb-2">Activar EcoSmart Bin</h1>
                  <p className="text-slate-500 text-sm">Ingresa tu Nick para sincronizar el basurero inteligente.</p>
                </div>

                <form onSubmit={handleActivate} className="space-y-6">
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase font-bold text-slate-600 tracking-[0.2em] ml-1">Tu Nick Registrado</label>
                    <div className="relative">
                      <span className="absolute left-6 top-1/2 -translate-y-1/2 text-emerald-500 font-bold">@</span>
                      <input 
                        type="text"
                        value={nick}
                        onChange={(e) => setNick(e.target.value)}
                        placeholder="ej: eco_warrior"
                        disabled={status === 'activating'}
                        className="w-full bg-white/5 border border-white/10 rounded-3xl py-6 pl-12 pr-6 text-xl font-bold outline-none focus:ring-2 focus:ring-emerald-500/20 transition-all placeholder:text-slate-800"
                        required
                      />
                    </div>
                  </div>

                  <button 
                    type="submit"
                    disabled={status === 'activating'}
                    className="w-full bg-emerald-500 hover:bg-emerald-400 disabled:bg-slate-800 disabled:text-slate-500 text-black font-black py-6 rounded-3xl flex items-center justify-center gap-3 transition-all hover:scale-[1.02] active:scale-95 shadow-xl shadow-emerald-500/20"
                  >
                    {status === 'activating' ? 'VALIDANDO NICK...' : 'SINCRONIZAR AHORA'}
                    <ChevronRight className="w-6 h-6" />
                  </button>
                </form>
              </motion.div>
            ) : (
              <motion.div
                key="success"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-center py-6"
              >
                <div className="w-20 h-20 bg-emerald-500 rounded-full flex items-center justify-center mb-8 mx-auto shadow-[0_0_40px_rgba(16,185,129,0.4)]">
                  <CheckCircle2 className="w-10 h-10 text-black" />
                </div>

                <h2 className="text-3xl font-black italic uppercase tracking-tighter mb-4">¡SINCRONIZADO!</h2>
                <p className="text-slate-400 mb-10">
                  El basurero físico ahora está vinculado a <span className="text-emerald-400 font-bold">@{nick}</span>. 
                  Los puntos se acreditarán automáticamente después de depositar.
                </p>

                <button 
                  onClick={() => setStatus('idle')}
                  className="px-8 py-4 bg-white/5 border border-white/10 rounded-2xl text-sm font-bold hover:bg-white/10 transition-all"
                >
                  Finalizar Sesión
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <p className="text-center mt-12 text-[10px] text-slate-700 uppercase tracking-[0.3em] font-bold">
          Modo Bin Terminal v2.4.0
        </p>
      </div>

      {/* Error / Registration Modal */}
      <AnimatePresence>
        {showModal && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-slate-950/90 backdrop-blur-md"
              onClick={() => setShowModal(false)}
            />
            
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative w-full max-w-sm glass-card rounded-[2.5rem] p-8 border-red-500/20 shadow-2xl overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-24 h-24 bg-red-500/5 blur-3xl -translate-y-1/2 translate-x-1/2" />

              <button 
                onClick={() => setShowModal(false)}
                className="absolute top-6 right-6 text-slate-500 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>

              <AnimatePresence mode="wait">
                {modalView === 'error' ? (
                  <motion.div
                    key="error-view"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 20 }}
                    className="text-center"
                  >
                    <div className="w-14 h-14 bg-red-500/10 rounded-2xl flex items-center justify-center mb-6 mx-auto">
                      <AlertCircle className="w-7 h-7 text-red-400" />
                    </div>
                    
                    <h3 className="text-xl font-black uppercase tracking-tighter mb-3">Nick no encontrado</h3>
                    <p className="text-slate-500 text-xs leading-relaxed mb-8">
                      El Nick <span className="text-white font-bold italic">@{nick}</span> no coincide con ninguna cuenta activa. ¿Qué deseas hacer?
                    </p>

                    <div className="space-y-3">
                      <button 
                        onClick={() => setShowModal(false)}
                        className="w-full py-4 bg-white/5 hover:bg-white/10 border border-white/10 text-white font-bold rounded-2xl text-xs transition-all"
                      >
                        REVISAR ORTOGRAFÍA
                      </button>
                      <button 
                        onClick={() => {
                          setModalView('register');
                          setRegisterData({ ...registerData, nick: nick });
                        }}
                        className="w-full py-4 bg-emerald-500 text-black font-black rounded-2xl text-xs hover:scale-[1.02] active:scale-95 transition-all shadow-lg shadow-emerald-500/20 uppercase"
                      >
                        Registrarme ahora
                      </button>
                    </div>
                  </motion.div>
                ) : (
                  <motion.div
                    key="register-view"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                  >
                    <div className="text-center mb-8">
                      <h3 className="text-xl font-black uppercase tracking-tighter mb-2">Nuevo Registro</h3>
                      <p className="text-slate-500 text-[10px] uppercase tracking-widest">Crea tu Eco-Identidad</p>
                    </div>

                    <form onSubmit={handleModalRegister} className="space-y-4">
                      <div className="space-y-1">
                        <label className="text-[10px] uppercase font-bold text-slate-600 ml-1">Nombre</label>
                        <div className="relative">
                          <User className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-700" />
                          <input 
                            type="text"
                            value={registerData.name}
                            onChange={(e) => setRegisterData({ ...registerData, name: e.target.value })}
                            className="w-full bg-white/5 border border-white/10 rounded-2xl py-3 pl-10 pr-4 text-sm outline-none focus:ring-1 focus:ring-emerald-500/30 transition-all text-white"
                            required
                          />
                        </div>
                      </div>

                      <div className="space-y-1">
                        <label className="text-[10px] uppercase font-bold text-slate-600 ml-1">Nick de Usuario</label>
                        <div className="relative">
                          <span className="absolute left-4 top-1/2 -translate-y-1/2 text-emerald-500 font-bold text-sm">@</span>
                          <input 
                            type="text"
                            value={registerData.nick}
                            onChange={(e) => setRegisterData({ ...registerData, nick: e.target.value })}
                            className="w-full bg-white/5 border border-white/10 rounded-2xl py-3 pl-10 pr-4 text-sm font-bold outline-none focus:ring-1 focus:ring-emerald-500/30 transition-all text-white"
                            required
                          />
                        </div>
                      </div>

                      <div className="space-y-1">
                        <label className="text-[10px] uppercase font-bold text-slate-600 ml-1">Email</label>
                        <div className="relative">
                          <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-700" />
                          <input 
                            type="email"
                            value={registerData.email}
                            onChange={(e) => setRegisterData({ ...registerData, email: e.target.value })}
                            className="w-full bg-white/5 border border-white/10 rounded-2xl py-3 pl-10 pr-4 text-sm outline-none focus:ring-1 focus:ring-emerald-500/30 transition-all text-white"
                            required
                          />
                        </div>
                      </div>

                      <button 
                        type="submit"
                        className="w-full bg-emerald-500 text-black font-black py-4 rounded-2xl mt-4 text-xs hover:scale-[1.02] active:scale-95 transition-all shadow-lg shadow-emerald-500/20 uppercase"
                      >
                        Crear y Activar
                      </button>
                    </form>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}

