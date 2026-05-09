import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Recycle, Coins, Zap } from 'lucide-react';
import { ImpactModal } from './ImpactModal';

export function Hero() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const scrollToRegister = () => {
    document.getElementById('puntos')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative min-h-[90vh] flex items-center justify-center pt-24 overflow-hidden">
      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-16">
          
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="flex-1 text-left"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-emerald-500/10 border border-emerald-500/20 rounded-full text-emerald-400 text-xs font-bold mb-6 w-fit">
              <span className="animate-pulse text-lg leading-none">•</span> EL FUTURO DEL RECICLAJE
            </div>
            <h1 className="text-5xl md:text-7xl font-extrabold leading-[1.1] mb-6 tracking-tight">
              Tu basura ahora <br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-blue-500">es valor digital.</span>
            </h1>
            <p className="text-slate-400 text-lg leading-relaxed mb-10 max-w-xl">
              Transformamos los espacios públicos con basureros inteligentes que recompensan tu compromiso ambiental. Canjea tus puntos por recompensas reales.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center gap-4">
              <button 
                onClick={scrollToRegister}
                className="w-full sm:w-auto px-8 py-4 bg-emerald-500 text-black font-bold rounded-xl shadow-[0_0_20px_rgba(16,185,129,0.3)] hover:bg-emerald-400 transition-all hover:scale-105 active:scale-95 group"
              >
                Empieza hoy
              </button>
              <button 
                onClick={() => setIsModalOpen(true)}
                className="w-full sm:w-auto px-8 py-4 glass-card font-bold rounded-xl hover:bg-white/5 transition-all text-sm text-white"
              >
                Ver Impacto Global
              </button>
            </div>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="flex-1 w-full"
          >
            <div className="grid grid-cols-1 gap-6">
              <div className="glass-card p-8 rounded-3xl group hover:border-emerald-500/50 transition-all">
                <div className="w-12 h-1 bg-white/5 rounded-2xl flex items-center justify-center mb-6 text-emerald-400">
                  <Recycle className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold mb-2">Total Sostenibilidad</h3>
                <p className="text-sm text-slate-500">Sistema IA de clasificación eficiente para un planeta más verde.</p>
              </div>
              
              <div className="grid grid-cols-2 gap-6">
                <div className="glass-card p-6 rounded-2xl group hover:border-blue-500/50 transition-all">
                  <div className="w-10 h-10 bg-white/5 rounded-xl flex items-center justify-center mb-4 text-blue-400">
                    <Coins className="w-5 h-5" />
                  </div>
                  <h4 className="font-bold text-sm mb-1 italic">Incentivos</h4>
                  <p className="text-[10px] text-slate-500">Cashback y descuentos VIP.</p>
                </div>
                <div className="glass-card p-6 rounded-2xl group hover:border-emerald-500/50 transition-all">
                  <div className="w-10 h-10 bg-white/5 rounded-xl flex items-center justify-center mb-4 text-emerald-400">
                    <Zap className="w-5 h-5" />
                  </div>
                  <h4 className="font-bold text-sm mb-1 italic">Smart Tech</h4>
                  <p className="text-[10px] text-slate-500">Sensores IoT 24/7.</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      <ImpactModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </section>
  );
}
