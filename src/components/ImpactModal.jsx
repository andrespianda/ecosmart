import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Globe, Droplets, Wind, Trash2 } from 'lucide-react';

export function ImpactModal({ isOpen, onClose }) {
  const images = [
    {
      url: "https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?auto=format&fit=crop&q=80&w=800",
      title: "Limpieza de Océanos",
      desc: "Nuestros puntos financian directamente brigadas de limpieza en costas críticas."
    },
    {
      url: "https://images.unsplash.com/photo-1611284446314-60a58acdbdd1?auto=format&fit=crop&q=80&w=800",
      title: "Reciclaje Eficiente",
      desc: "Uso responsable: Clasificación inteligente que evita la contaminación cruzada."
    },
    {
      url: "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&q=80&w=800",
      title: "Reforestación Activa",
      desc: "Por cada 1000kg registrados, plantamos 10 árboles nativos en zonas degradadas."
    }
  ];

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-slate-950/80 backdrop-blur-xl"
          />
          
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="relative w-full max-w-5xl bg-slate-900 border border-white/10 rounded-[2.5rem] overflow-hidden shadow-2xl"
          >
            <button 
              onClick={onClose}
              className="absolute top-6 right-6 z-50 p-2 bg-white/5 hover:bg-white/10 rounded-full transition-all"
            >
              <X className="w-6 h-6 text-white" />
            </button>

            <div className="grid grid-cols-1 lg:grid-cols-2">
              <div className="p-12 space-y-8">
                <div>
                  <div className="inline-flex items-center gap-2 text-emerald-400 text-xs font-bold tracking-widest uppercase mb-4">
                    <Globe className="w-4 h-4" /> Impacto Global EcoSmart
                  </div>
                  <h2 className="text-4xl font-black italic uppercase tracking-tighter text-white">Mitigación <span className="text-emerald-500">Real</span></h2>
                </div>
                
                <p className="text-slate-400 leading-relaxed">
                  No solo recolectamos basura, cerramos el ciclo. Nuestra red de basureros inteligentes ha logrado reducir la basura en vertederos en un 40% en las áreas de implementación.
                </p>

                <div className="grid grid-cols-2 gap-6">
                  <div className="p-4 rounded-2xl bg-white/5 border border-white/5">
                    <Wind className="w-5 h-5 text-cyan-400 mb-2" />
                    <p className="text-xl font-bold text-white">-15T</p>
                    <p className="text-[10px] text-slate-500 uppercase tracking-widest">CO2 Reducido</p>
                  </div>
                  <div className="p-4 rounded-2xl bg-white/5 border border-white/5">
                    <Droplets className="w-5 h-5 text-blue-400 mb-2" />
                    <p className="text-xl font-bold text-white">+8M L</p>
                    <p className="text-[10px] text-slate-500 uppercase tracking-widest">Agua Protegida</p>
                  </div>
                </div>

                <div className="pt-8 border-t border-white/5">
                  <h4 className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-4">Uso Responsable:</h4>
                  <ul className="space-y-3">
                    <li className="flex items-center gap-3 text-sm text-slate-300">
                      <div className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                      No introducir líquidos en el compartimento de papel.
                    </li>
                    <li className="flex items-center gap-3 text-sm text-slate-300">
                      <div className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                      Validar el Nick antes de cada depósito para sumar puntos.
                    </li>
                  </ul>
                </div>
              </div>

              <div className="relative h-full min-h-[400px] bg-slate-950 p-8 flex flex-col gap-4 overflow-y-auto max-h-[600px]">
                <h4 className="text-xs font-bold text-emerald-500 uppercase tracking-widest mb-2 sticky top-0 bg-slate-950 py-2 z-10 italic">Galería de Acción:</h4>
                {images.map((img, i) => (
                  <motion.div 
                    key={i}
                    whileHover={{ scale: 1.02 }}
                    className="relative group rounded-2xl overflow-hidden aspect-video border border-white/5"
                  >
                    <img src={img.url} alt={img.title} className="w-full h-full object-cover opacity-60 group-hover:opacity-100 transition-opacity" />
                    <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/80 to-transparent">
                      <p className="font-bold text-white text-sm">{img.title}</p>
                      <p className="text-[10px] text-slate-300">{img.desc}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
