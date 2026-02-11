'use client';

import { motion } from 'framer-motion';

const pillars = [
    {
        icon: (
            <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
            </svg>
        ),
        title: 'Fusión con Propósito',
        description: 'No mezclamos por mezclar. Cada técnica japonesa que adoptamos realza los sabores mediterráneos que amamos.',
    },
    {
        icon: (
            <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
            </svg>
        ),
        title: 'Ambiente Inmersivo',
        description: 'Luces de neón que evocan Tokio al atardecer. Blancos y azules que transportan a Santorini. Una atmósfera que se siente.',
    },
    {
        icon: (
            <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
            </svg>
        ),
        title: 'Platos para Compartir',
        description: 'Diseñados para el centro de la mesa. Para probar, comentar, y descubrir juntos. La comida une.',
    },
];

export default function ExperienceSection() {
    return (
        <section id="experiencia" className="section relative overflow-hidden">
            {/* Background Elements */}
            <div className="absolute inset-0 pointer-events-none">
                <div
                    className="absolute top-1/4 -left-32 w-64 h-64 rounded-full opacity-10 blur-3xl"
                    style={{ background: 'var(--neon-cyan)' }}
                />
                <div
                    className="absolute bottom-1/4 -right-32 w-80 h-80 rounded-full opacity-10 blur-3xl"
                    style={{ background: 'var(--neon-magenta)' }}
                />
            </div>

            <motion.div
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-100px' }}
                transition={{ duration: 0.8 }}
                className="relative z-10"
            >
                {/* Section Header */}
                <div className="text-center mb-16">
                    <motion.p
                        initial={{ opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5 }}
                        className="text-sm uppercase tracking-[0.3em] text-cyan-400 mb-4"
                    >
                        La Experiencia
                    </motion.p>
                    <h2 className="text-4xl md:text-5xl lg:text-6xl font-light tracking-wide mb-6">
                        <span className="text-white">Tokio de noche</span>
                        <br />
                        <span className="gradient-text">Santorini al atardecer</span>
                    </h2>
                    <p className="text-white/60 max-w-2xl mx-auto text-lg">
                        Un restaurante que no solo sirve comida, sino que crea momentos.
                        Donde cada detalle está pensado para que te olvides del mundo exterior.
                    </p>
                </div>

                {/* Pillars Grid */}
                <div className="grid md:grid-cols-3 gap-8 mt-12">
                    {pillars.map((pillar, index) => (
                        <motion.div
                            key={pillar.title}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, delay: index * 0.15 }}
                            className="group glass rounded-3xl p-8 text-center hover:scale-[1.02] transition-transform duration-300 cursor-pointer"
                        >
                            {/* Icon */}
                            <div className="inline-flex items-center justify-center w-20 h-20 rounded-2xl mb-6 bg-gradient-to-br from-cyan-500/20 to-fuchsia-500/20 text-cyan-400 group-hover:text-white transition-colors">
                                {pillar.icon}
                            </div>

                            {/* Title */}
                            <h3 className="text-xl font-medium text-white mb-4">
                                {pillar.title}
                            </h3>

                            {/* Description */}
                            <p className="text-white/50 leading-relaxed">
                                {pillar.description}
                            </p>
                        </motion.div>
                    ))}
                </div>

                {/* Quote */}
                <motion.blockquote
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, delay: 0.4 }}
                    className="mt-20 text-center"
                >
                    <p className="text-2xl md:text-3xl font-light text-white/80 italic max-w-3xl mx-auto">
                        &ldquo;No venimos aquí solo a comer. Venimos a vivir algo distinto.&rdquo;
                    </p>
                    <cite className="block mt-4 text-white/40 not-italic">
                        — Filosofía Seda & Olivo
                    </cite>
                </motion.blockquote>
            </motion.div>
        </section>
    );
}
