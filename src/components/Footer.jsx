import React from 'react';
import { Leaf, Twitter, Instagram, Linkedin } from 'lucide-react';

export function Footer() {
  return (
    <footer className="py-12 border-t border-white/5 mt-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-12">
          
          <div className="flex flex-col items-center md:items-start gap-4">
            <div className="flex items-center gap-2">
              <Leaf className="w-6 h-6 text-emerald-400" />
              <span className="font-bold text-lg tracking-tighter text-white">
                ECOSMART BIN
              </span>
            </div>
            <p className="text-slate-500 text-sm max-w-xs text-center md:text-left">
              Redefiniendo la sostenibilidad urbana mediante tecnología inteligente e incentivos reales.
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-12">
            <div className="text-center md:text-left">
              <h4 className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-4">Producto</h4>
              <ul className="space-y-2 text-sm text-slate-500">
                <li className="hover:text-emerald-400 cursor-pointer transition-colors">Características</li>
                <li className="hover:text-emerald-400 cursor-pointer transition-colors">Casos de éxito</li>
                <li className="hover:text-emerald-400 cursor-pointer transition-colors">Hardware v2.0</li>
              </ul>
            </div>

            <div className="text-center md:text-left">
              <h4 className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-4">Compañía</h4>
              <ul className="space-y-2 text-sm text-slate-500">
                <li className="hover:text-emerald-400 cursor-pointer transition-colors">Sobre nosotros</li>
                <li className="hover:text-emerald-400 cursor-pointer transition-colors">Sostenibilidad</li>
                <li className="hover:text-emerald-400 cursor-pointer transition-colors">Carreras</li>
              </ul>
            </div>
          </div>

          <div className="flex flex-col items-center md:items-end gap-6">
            <div className="flex gap-4">
              <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-emerald-500 hover:text-slate-950 transition-all cursor-pointer">
                <Twitter className="w-5 h-5" />
              </div>
              <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-emerald-500 hover:text-slate-950 transition-all cursor-pointer">
                <Instagram className="w-5 h-5" />
              </div>
              <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-emerald-500 hover:text-slate-950 transition-all cursor-pointer">
                <Linkedin className="w-5 h-5" />
              </div>
            </div>
          </div>

        </div>

        <div className="mt-16 pt-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-slate-600">
            © 2026 EcoSmart Bin S.A.S. Todos los derechos reservados.
          </p>
          <div className="flex gap-6 text-[10px] uppercase font-bold text-slate-700 tracking-widest">
            <span className="hover:text-slate-400 cursor-pointer transition-colors">Privacidad</span>
            <span className="hover:text-slate-400 cursor-pointer transition-colors">Términos</span>
            <span className="hover:text-slate-400 cursor-pointer transition-colors">Cookies</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
