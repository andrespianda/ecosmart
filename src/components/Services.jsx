import React from 'react';
import { motion } from 'motion/react';
import { Music, School, GraduationCap, Building2 } from 'lucide-react';

const services = [
  {
    title: "Conciertos y Festivales",
    description: "Gestión masiva de residuos con incentivos inmediatos en bebidas y mercancía oficial.",
    icon: Music,
    color: "from-purple-500 to-emerald-500"
  },
  {
    title: "Universidades",
    description: "Sistemas integrados para campus sostenibles. Los puntos se canjean en cafeterías y librerías.",
    icon: GraduationCap,
    color: "from-blue-500 to-cyan-500"
  },
  {
    title: "Colegios",
    description: "Educación ambiental lúdica. Gamificación del reciclaje para las nuevas generaciones.",
    icon: School,
    color: "from-emerald-500 to-teal-500"
  },
  {
    title: "Entidades Corporativas",
    description: "Programas de responsabilidad social empresarial con beneficios fiscales y de imagen.",
    icon: Building2,
    color: "from-orange-500 to-red-500"
  }
];

export function Services() {
  return (
    <section id="services" className="py-24 px-6 bg-slate-900/30">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
          <div className="max-w-2xl">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 italic">Servicios a tu <span className="text-emerald-400">Medida</span></h2>
            <p className="text-slate-400 text-lg">Adaptamos nuestra tecnología inteligente a cualquier entorno con alta afluencia de personas.</p>
          </div>
          <div className="hidden md:block h-px flex-1 bg-white/10 mb-6 mx-12" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="glass-card p-8 rounded-3xl group hover:border-emerald-400/30 transition-all text-left"
            >
              <div className="text-emerald-400 mb-6 group-hover:scale-110 transition-transform">
                <service.icon className="w-8 h-8" />
              </div>
              <h4 className="font-bold text-lg mb-2">{service.title}</h4>
              <p className="text-xs text-slate-500 leading-relaxed group-hover:text-slate-400">
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
