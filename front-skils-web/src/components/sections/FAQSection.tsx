'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';

interface FAQItem {
    question: string;
    answer: string;
}

const faqData: FAQItem[] = [
    {
        question: '¿Tienen opciones para alérgicos o intolerancias?',
        answer: 'Absolutamente. Nuestra cocina está preparada para adaptar la mayoría de platos a alergias e intolerancias (gluten, lactosa, frutos secos, mariscos, etc.). Por favor, indícalo al reservar o al llegar. El equipo de sala te guiará por las opciones seguras.',
    },
    {
        question: '¿Aceptan grupos grandes o eventos privados?',
        answer: 'Sí, disponemos de un espacio semiprivado para grupos de hasta 12 personas. Para eventos más grandes o privatizaciones completas, contáctanos directamente por teléfono o WhatsApp con al menos 2 semanas de antelación.',
    },
    {
        question: '¿Puedo celebrar un cumpleaños u ocasión especial?',
        answer: '¡Por supuesto! Nos encanta formar parte de celebraciones. Podemos preparar un postre especial, decoración de mesa y hasta coordinar sorpresas. Solo indícalo en el campo de preferencias al reservar.',
    },
    {
        question: '¿Cuál es la política de cancelación?',
        answer: 'Puedes cancelar o modificar tu reserva sin coste hasta 24 horas antes. Cancelaciones con menos antelación pueden estar sujetas a un cargo de 15€ por persona en caso de grupos grandes (6+ personas).',
    },
    {
        question: '¿Tienen menú degustación?',
        answer: 'Sí, ofrecemos dos experiencias de degustación: "El Encuentro" (5 tiempos, 55€) y "Seda & Olivo" (8 tiempos con maridaje de sake y vinos, 85€). Disponibles de martes a jueves con reserva previa.',
    },
    {
        question: '¿Se puede ir sin reserva?',
        answer: 'Aunque recomendamos reservar —especialmente viernes y sábados— siempre intentamos acomodar a quien llega sin reserva si hay disponibilidad. La barra suele tener espacio para una copa o tapeo informal.',
    },
    {
        question: '¿Tienen opciones veganas o vegetarianas?',
        answer: 'Nuestra carta incluye opciones vegetarianas señalizadas y podemos adaptar varios platos a dietas veganas. El Bento Vegetal es completamente plant-based y uno de los favoritos de nuestros clientes.',
    },
];

export default function FAQSection() {
    const [openIndex, setOpenIndex] = useState<number | null>(null);

    const toggleFAQ = (index: number) => {
        setOpenIndex(openIndex === index ? null : index);
    };

    return (
        <section id="faq" className="section">
            <motion.div
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-100px' }}
                transition={{ duration: 0.8 }}
            >
                {/* Section Header */}
                <div className="text-center mb-12">
                    <h2 className="text-4xl md:text-5xl font-light tracking-wide mb-4">
                        <span className="gradient-text">Preguntas Frecuentes</span>
                    </h2>
                    <p className="text-white/60 max-w-2xl mx-auto">
                        Todo lo que necesitas saber antes de visitarnos.
                    </p>
                </div>

                {/* FAQ Items */}
                <div className="max-w-3xl mx-auto space-y-4">
                    {faqData.map((item, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.4, delay: index * 0.05 }}
                            className="glass rounded-2xl overflow-hidden"
                        >
                            <button
                                onClick={() => toggleFAQ(index)}
                                className="w-full px-6 py-5 flex items-center justify-between text-left cursor-pointer group"
                                aria-expanded={openIndex === index}
                                aria-controls={`faq-answer-${index}`}
                            >
                                <span className="text-white font-medium pr-4 group-hover:text-cyan-300 transition-colors">
                                    {item.question}
                                </span>
                                <motion.span
                                    animate={{ rotate: openIndex === index ? 180 : 0 }}
                                    transition={{ duration: 0.2 }}
                                    className="shrink-0 text-white/40 group-hover:text-cyan-400 transition-colors"
                                >
                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                                    </svg>
                                </motion.span>
                            </button>

                            <AnimatePresence>
                                {openIndex === index && (
                                    <motion.div
                                        id={`faq-answer-${index}`}
                                        initial={{ height: 0, opacity: 0 }}
                                        animate={{ height: 'auto', opacity: 1 }}
                                        exit={{ height: 0, opacity: 0 }}
                                        transition={{ duration: 0.3, ease: 'easeInOut' }}
                                        className="overflow-hidden"
                                    >
                                        <div className="px-6 pb-5 text-white/60 leading-relaxed">
                                            {item.answer}
                                        </div>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </motion.div>
                    ))}
                </div>

                {/* Bottom Help Text */}
                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.3 }}
                    className="text-center mt-12"
                >
                    <p className="text-white/40 text-sm">
                        ¿Tienes otra pregunta? Escríbenos a{' '}
                        <a
                            href="mailto:hola@sedayolivo.es"
                            className="text-cyan-400 hover:text-cyan-300 transition-colors cursor-pointer"
                        >
                            hola@sedayolivo.es
                        </a>
                    </p>
                </motion.div>
            </motion.div>
        </section>
    );
}
