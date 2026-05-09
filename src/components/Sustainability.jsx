import React from 'react';
import { motion } from 'motion/react';
import { Globe, Heart, Sprout, BarChart3 } from 'lucide-react';

export function Sustainability() {
  return (
    <section id="sustainability" className="py-24 px-6 relative overflow-hidden">
      <div className="absolute top-1/2 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-emerald-500/20 to-transparent" />
      
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-6xl font-black mb-8 italic">SOSTENIBILIDAD <span className="text-emerald-500">RADICAL</span></h2>
          <div className="space-y-8">
            <div className="flex gap-6">
              <div className="flex-shrink-0 w-12 h-12 rounded-full border border-emerald-500/50 flex items-center justify-center">
                <Globe className="w-6 h-6 text-emerald-400" />
              </div>
              <div>
                <h4 className="text-lg font-bold mb-2 uppercase tracking-wide">Impacto Planetario</h4>
                <p className="text-slate-400 text-sm leading-relaxed">Reducimos la huella de carbono mediante la clasificación automatizada y optimización de rutas de recolección.</p>
              </div>
            </div>

            <div className="flex gap-6">
              <div className="flex-shrink-0 w-12 h-12 rounded-full border border-cyan-500/50 flex items-center justify-center">
                <BarChart3 className="w-6 h-6 text-cyan-400" />
              </div>
              <div>
                <h4 className="text-lg font-bold mb-2 uppercase tracking-wide">Beneficio Económico</h4>
                <p className="text-slate-400 text-sm leading-relaxed">Convertimos el desecho en moneda. Las entidades ahorran costos operativos mientras los usuarios ganan recompensas.</p>
              </div>
            </div>

            <div className="flex gap-6">
              <div className="flex-shrink-0 w-12 h-12 rounded-full border border-emerald-500/50 flex items-center justify-center">
                <Heart className="w-6 h-6 text-emerald-400" />
              </div>
              <div>
                <h4 className="text-lg font-bold mb-2 uppercase tracking-wide">Bienestar Social</h4>
                <p className="text-slate-400 text-sm leading-relaxed">Fomentamos una cultura de limpieza y respeto en espacios compartidos, elevando la calidad de vida urbana.</p>
              </div>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="relative aspect-square"
        >
          {/* Futuristic infographic placeholder */}
          <div className="absolute inset-0 border-[20px] border-emerald-500/10 rounded-full animate-[spin_20s_linear_infinite]" />
          <div className="absolute inset-[15%] border border-cyan-500/20 rounded-full animate-[spin_15s_linear_infinite_reverse]" />
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center">
              <Sprout className="w-24 h-24 text-emerald-400 mx-auto mb-4 drop-shadow-[0_0_20px_rgba(52,211,153,0.5)]" />
              <span className="block text-5xl font-black text-white">100%</span>
              <span className="block text-xs uppercase tracking-[0.3em] text-emerald-500 font-bold">Circular Economy</span>
            </div>
          </div>

          <div className="absolute top-0 right-0 p-4 bg-slate-900 border border-white/10 rounded-2xl backdrop-blur-md">
            <p className="text-[10px] text-slate-500 font-mono mb-1 tracking-tighter">Real_time_data:</p>
            <p className="text-sm font-bold text-emerald-400">+1.2M kg recycled</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
