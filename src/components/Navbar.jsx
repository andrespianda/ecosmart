import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Leaf, LogOut, Menu, X } from 'lucide-react';

export function Navbar({ user }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 px-6 py-4">
      <div className="max-w-7xl mx-auto flex items-center justify-between glass-card rounded-2xl px-8 py-4">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-emerald-500 rounded-lg flex items-center justify-center">
            <Leaf className="w-5 h-5 text-black" />
          </div>
          <span className="text-xl font-extrabold tracking-tight">ECO<span className="text-emerald-400">SMART</span></span>
        </div>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-300">
          <a href="#services" className="hover:text-white transition-colors">Servicios</a>
          <a href="#sustainability" className="hover:text-white transition-colors">Sostenibilidad</a>
          <a href="#puntos" className="hover:text-white transition-colors">Puntos</a>
          <a href="#contact" className="hover:text-white transition-colors">Soporte</a>
        </div>

        <div className="flex items-center gap-4">
          {user ? (
            <div className="flex items-center gap-4">
              <div className="flex flex-col items-end">
                <span className="text-xs text-slate-400 font-mono">@{user.name}</span>
                <span className="text-sm font-bold text-emerald-400">{user.points} pts</span>
              </div>
            </div>
          ) : (
            <div className="hidden sm:flex items-center gap-4">
              <a 
                href="#puntos"
                className="px-6 py-2 text-sm font-bold bg-white text-black rounded-full hover:bg-emerald-400 transition-all glow-emerald"
              >
                Registrarme
              </a>
            </div>
          )}
          
          <button className="md:hidden" onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <X className="text-white" /> : <Menu className="text-white" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="md:hidden absolute top-24 left-6 right-6 bg-slate-900 border border-white/10 rounded-2xl p-6 flex flex-col gap-4 z-40 shadow-2xl"
          >
            <a href="#services" onClick={() => setIsOpen(false)}>Servicios</a>
            <a href="#sustainability" onClick={() => setIsOpen(false)}>Sostenibilidad</a>
            <a href="#puntos" onClick={() => setIsOpen(false)}>Puntos</a>
            <a href="#contact" onClick={() => setIsOpen(false)}>Soporte</a>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
