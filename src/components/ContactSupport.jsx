import React from 'react';
import { motion } from 'motion/react';
import { LifeBuoy, Phone, Mail, MapPin, Send } from 'lucide-react';

export function ContactSupport() {
  return (
    <section id="contact" className="py-24 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-12">
        
        {/* Contact Info */}
        <div className="lg:col-span-1 space-y-12">
          <div>
            <h2 className="text-4xl font-bold bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent mb-6">Contáctanos</h2>
            <p className="text-slate-400 mb-8">¿Interesado en implementar EcoSmart Bin en tu institución o evento masivo? Estamos listos para ayudarte.</p>
            
            <div className="space-y-6">
              <div className="flex items-center gap-4 text-slate-300">
                <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center border border-white/10">
                  <Phone className="w-5 h-5 text-emerald-400" />
                </div>
                <div>
                  <p className="text-xs text-slate-500 uppercase tracking-widest font-bold">Llámanos</p>
                  <p className="font-medium">+57 (300) 123-4567</p>
                </div>
              </div>

              <div className="flex items-center gap-4 text-slate-300">
                <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center border border-white/10">
                  <Mail className="w-5 h-5 text-cyan-400" />
                </div>
                <div>
                  <p className="text-xs text-slate-500 uppercase tracking-widest font-bold">Escríbenos</p>
                  <p className="font-medium">hola@ecosmartbin.com</p>
                </div>
              </div>

              <div className="flex items-center gap-4 text-slate-300">
                <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center border border-white/10">
                  <MapPin className="w-5 h-5 text-emerald-400" />
                </div>
                <div>
                  <p className="text-xs text-slate-500 uppercase tracking-widest font-bold">Ubicación</p>
                  <p className="font-medium">Bogotá, Colombia</p>
                </div>
              </div>
            </div>
          </div>

          <div className="glass-card p-8 rounded-3xl">
            <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
              <LifeBuoy className="w-5 h-5 text-emerald-400" />
              Soporte Técnico
            </h3>
            <p className="text-sm text-slate-500 mb-6 lowercase">¿Problemas con tu basurero o puntos? Nuestro equipo de ingenieros está disponible 24/7.</p>
            <button className="w-full py-3 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl text-sm font-bold transition-all text-white">
              Abrir Ticket de Soporte
            </button>
          </div>
        </div>

        {/* Contact Form */}
        <div className="lg:col-span-2">
          <div className="glass-card p-10 rounded-[2.5rem] backdrop-blur-xl">
            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[10px] uppercase font-bold text-slate-500 tracking-[0.2em] ml-1">Tu Nombre</label>
                  <input type="text" className="w-full bg-white/5 border border-white/10 rounded-2xl p-4 focus:ring-1 focus:ring-emerald-500 outline-none transition-all placeholder:text-slate-800 text-white" placeholder="Nombre completo" />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] uppercase font-bold text-slate-500 tracking-[0.2em] ml-1">Tu Empresa/Entidad</label>
                  <input type="text" className="w-full bg-white/5 border border-white/10 rounded-2xl p-4 focus:ring-1 focus:ring-emerald-500 outline-none transition-all placeholder:text-slate-800 text-white" placeholder="Ej: Universidad Nacional" />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] uppercase font-bold text-slate-500 tracking-[0.2em] ml-1">Asunto</label>
                <select className="w-full bg-white/5 border border-white/10 rounded-2xl p-4 focus:ring-1 focus:ring-emerald-500 outline-none transition-all appearance-none text-slate-400">
                  <option className="bg-slate-900 font-sans">Cotización de proyecto</option>
                  <option className="bg-slate-900 font-sans">Información de puntos</option>
                  <option className="bg-slate-900 font-sans">Soporte técnico</option>
                  <option className="bg-slate-900 font-sans">Alianzas estratégicas</option>
                </select>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] uppercase font-bold text-slate-500 tracking-[0.2em] ml-1">Mensaje</label>
                <textarea rows={5} className="w-full bg-white/5 border border-white/10 rounded-2xl p-4 focus:ring-1 focus:ring-emerald-500 outline-none transition-all placeholder:text-slate-800 resize-none text-white" placeholder="Cuéntanos más sobre tus necesidades..."></textarea>
              </div>

              <button className="px-10 py-4 bg-emerald-500 hover:bg-emerald-400 text-black font-black rounded-2xl flex items-center justify-center gap-2 transition-all hover:scale-[1.02] active:scale-95 group shadow-lg shadow-emerald-500/20">
                ENVIAR MENSAJE
                <Send className="w-4 h-4" />
              </button>
            </form>
          </div>
        </div>

      </div>
    </section>
  );
}
