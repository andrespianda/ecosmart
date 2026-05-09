import React from 'react';
import { motion } from 'motion/react';
import { Play } from 'lucide-react';

export function VideoSection() {
  return (
    <section className="py-24 px-6 relative">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">¿Cómo funciona?</h2>
          <p className="text-slate-400">Mira nuestro EcoSmart Bin en acción en eventos masivos y campus universitarios.</p>
        </div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="relative aspect-video rounded-[2.5rem] overflow-hidden glass-card shadow-2xl group cursor-pointer flex items-center justify-center"
        >
          {/* Mock Video Thumbnail */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent z-10" />
          
          <div className="absolute inset-0 flex items-center justify-center z-20">
            <div className="w-20 h-20 bg-white/10 backdrop-blur-xl border border-white/20 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform shadow-[0_0_30px_rgba(255,255,255,0.1)]">
              <Play className="w-8 h-8 text-white fill-white ml-1" />
            </div>
          </div>

          <div className="absolute bottom-8 left-8 z-20 text-left">
            <p className="text-xs font-bold text-emerald-400 mb-1 tracking-widest uppercase">Demo en Vivo</p>
            <h3 className="text-2xl font-bold italic">Funcionamiento en Conciertos y Estadios</h3>
          </div>

          {/* Background Mock */}
          <div className="w-full h-full bg-[#020617]/80 flex items-center justify-center">
            <div className="w-48 h-64 bg-slate-900 rounded-2xl border-4 border-slate-800 relative shadow-2xl">
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center gap-2 opacity-30">
                <div className="w-12 h-1 bg-emerald-500 rounded-full"></div>
                <div className="text-[10px] uppercase font-bold tracking-tighter">Smart Bin X-01</div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
