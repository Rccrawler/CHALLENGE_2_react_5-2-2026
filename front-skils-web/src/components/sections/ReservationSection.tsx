'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';
import { smoothScrollTo } from '@/lib/smoothScroll';

interface FormData {
    nombre: string;
    email: string;
    telefono: string;
    fecha: string;
    hora: string;
    personas: string;
    preferencias: string;
}

export default function ReservationSection() {
    const [formData, setFormData] = useState<FormData>({
        nombre: '',
        email: '',
        telefono: '',
        fecha: '',
        hora: '',
        personas: '2',
        preferencias: '',
    });
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
        setFormData(prev => ({
            ...prev,
            [e.target.name]: e.target.value,
        }));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);

        // Simular envío
        await new Promise(resolve => setTimeout(resolve, 1500));

        setIsSubmitting(false);
        setIsSuccess(true);
    };

    const inputClasses = `
    w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3.5
    text-white placeholder-white/40
    focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400/50
    transition-all duration-200
    hover:border-white/20
  `;

    const labelClasses = 'block text-sm font-medium text-white/70 mb-2';

    if (isSuccess) {
        return (
            <section id="reservas" className="section">
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="max-w-2xl mx-auto text-center glass rounded-3xl p-12"
                >
                    <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-gradient-to-r from-cyan-400 to-fuchsia-500 flex items-center justify-center">
                        <svg className="w-10 h-10 text-black" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                    </div>
                    <h3 className="text-3xl font-light gradient-text mb-4">¡Reserva Confirmada!</h3>
                    <p className="text-white/60 mb-6">
                        Te hemos enviado un email de confirmación a <span className="text-white">{formData.email}</span>
                    </p>
                    <p className="text-white/40 text-sm">
                        Te esperamos el {formData.fecha} a las {formData.hora} para {formData.personas} personas.
                    </p>
                    <button
                        onClick={() => setIsSuccess(false)}
                        className="btn-secondary mt-8"
                    >
                        Hacer otra reserva
                    </button>
                </motion.div>
            </section>
        );
    }

    return (
        <section id="reservas" className="section relative overflow-hidden">
            {/* Background Decoration */}
            <div className="absolute inset-0 pointer-events-none">
                <div
                    className="absolute top-0 left-1/4 w-96 h-96 rounded-full opacity-5 blur-3xl"
                    style={{ background: 'var(--neon-magenta)' }}
                />
                <div
                    className="absolute bottom-0 right-1/4 w-80 h-80 rounded-full opacity-5 blur-3xl"
                    style={{ background: 'var(--neon-cyan)' }}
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
                <div className="text-center mb-12">
                    <h2 className="text-4xl md:text-5xl font-light tracking-wide mb-4">
                        <span className="gradient-text">Reserva tu Mesa</span>
                    </h2>
                    <p className="text-white/60 max-w-2xl mx-auto">
                        Asegura tu lugar en una experiencia gastronómica única.
                        Confirmación inmediata por email.
                    </p>
                </div>

                {/* Form Container */}
                <div className="max-w-3xl mx-auto">
                    <motion.form
                        onSubmit={handleSubmit}
                        className="glass rounded-3xl p-8 md:p-12"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                    >
                        <div className="grid md:grid-cols-2 gap-6">
                            {/* Nombre */}
                            <div>
                                <label htmlFor="nombre" className={labelClasses}>
                                    Nombre completo *
                                </label>
                                <input
                                    type="text"
                                    id="nombre"
                                    name="nombre"
                                    required
                                    placeholder="Tu nombre"
                                    value={formData.nombre}
                                    onChange={handleChange}
                                    className={inputClasses}
                                />
                            </div>

                            {/* Email */}
                            <div>
                                <label htmlFor="email" className={labelClasses}>
                                    Email *
                                </label>
                                <input
                                    type="email"
                                    id="email"
                                    name="email"
                                    required
                                    placeholder="tu@email.com"
                                    value={formData.email}
                                    onChange={handleChange}
                                    className={inputClasses}
                                />
                            </div>

                            {/* Teléfono */}
                            <div>
                                <label htmlFor="telefono" className={labelClasses}>
                                    Teléfono
                                </label>
                                <input
                                    type="tel"
                                    id="telefono"
                                    name="telefono"
                                    placeholder="+34 600 000 000"
                                    value={formData.telefono}
                                    onChange={handleChange}
                                    className={inputClasses}
                                />
                            </div>

                            {/* Personas */}
                            <div>
                                <label htmlFor="personas" className={labelClasses}>
                                    Número de personas *
                                </label>
                                <select
                                    id="personas"
                                    name="personas"
                                    required
                                    value={formData.personas}
                                    onChange={handleChange}
                                    className={`${inputClasses} cursor-pointer`}
                                >
                                    {[1, 2, 3, 4, 5, 6, 7, 8].map(num => (
                                        <option key={num} value={num} className="bg-[#0a0a0f]">
                                            {num} {num === 1 ? 'persona' : 'personas'}
                                        </option>
                                    ))}
                                    <option value="9+" className="bg-[#0a0a0f]">Más de 8 (grupo)</option>
                                </select>
                            </div>

                            {/* Fecha */}
                            <div>
                                <label htmlFor="fecha" className={labelClasses}>
                                    Fecha *
                                </label>
                                <input
                                    type="date"
                                    id="fecha"
                                    name="fecha"
                                    required
                                    value={formData.fecha}
                                    onChange={handleChange}
                                    min={new Date().toISOString().split('T')[0]}
                                    className={`${inputClasses} cursor-pointer`}
                                />
                            </div>

                            {/* Hora */}
                            <div>
                                <label htmlFor="hora" className={labelClasses}>
                                    Hora *
                                </label>
                                <select
                                    id="hora"
                                    name="hora"
                                    required
                                    value={formData.hora}
                                    onChange={handleChange}
                                    className={`${inputClasses} cursor-pointer`}
                                >
                                    <option value="" className="bg-[#0a0a0f]">Selecciona hora</option>
                                    {['13:00', '13:30', '14:00', '14:30', '20:00', '20:30', '21:00', '21:30', '22:00'].map(hora => (
                                        <option key={hora} value={hora} className="bg-[#0a0a0f]">{hora}</option>
                                    ))}
                                </select>
                            </div>

                            {/* Preferencias */}
                            <div className="md:col-span-2">
                                <label htmlFor="preferencias" className={labelClasses}>
                                    Preferencias o alergias
                                </label>
                                <textarea
                                    id="preferencias"
                                    name="preferencias"
                                    rows={3}
                                    placeholder="Cuéntanos si hay algo que debamos saber: alergias, intolerancias, ocasión especial..."
                                    value={formData.preferencias}
                                    onChange={handleChange}
                                    className={`${inputClasses} resize-none`}
                                />
                            </div>
                        </div>

                        {/* Microcopy */}
                        <div className="flex items-center gap-2 mt-6 text-white/40 text-sm">
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                            <span>Confirmación inmediata</span>
                            <span className="mx-2">•</span>
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                            </svg>
                            <span>Datos seguros</span>
                        </div>

                        {/* Buttons */}
                        <div className="flex flex-col sm:flex-row gap-4 mt-8">
                            <button
                                type="submit"
                                disabled={isSubmitting}
                                className={`btn-primary flex-1 flex items-center justify-center gap-2 ${isSubmitting ? 'opacity-70 cursor-not-allowed' : ''
                                    }`}
                            >
                                {isSubmitting ? (
                                    <>
                                        <svg className="w-5 h-5 animate-spin" fill="none" viewBox="0 0 24 24">
                                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                                        </svg>
                                        Procesando...
                                    </>
                                ) : (
                                    'Confirmar reserva'
                                )}
                            </button>
                            <button
                                type="button"
                                onClick={() => smoothScrollTo('ubicacion')}
                                className="btn-secondary"
                            >
                                Ver ubicación
                            </button>
                        </div>
                    </motion.form>
                </div>
            </motion.div>
        </section>
    );
}
