'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';

const galleryImages = [
    { id: 1, src: '/frames/Seda__olivo_202602091204_644ka_010.jpg', alt: 'Cóctel signature con neón', category: 'cócteles' },
    { id: 2, src: '/frames/Seda__olivo_202602091204_644ka_025.jpg', alt: 'Ambiente del restaurante', category: 'ambiente' },
    { id: 3, src: '/frames/Seda__olivo_202602091204_644ka_040.jpg', alt: 'Splash de bebida premium', category: 'cócteles' },
    { id: 4, src: '/frames/Seda__olivo_202602091204_644ka_055.jpg', alt: 'Detalle de presentación', category: 'platos' },
    { id: 5, src: '/frames/Seda__olivo_202602091204_644ka_065.jpg', alt: 'Experiencia gastronómica', category: 'ambiente' },
    { id: 6, src: '/frames/Seda__olivo_202602091204_644ka_075.jpg', alt: 'Cóctel final', category: 'cócteles' },
];

export default function GallerySection() {
    const [hoveredId, setHoveredId] = useState<number | null>(null);

    return (
        <section id="galeria" className="section bg-gradient-to-b from-[#0f0f1a] to-[#0a0a0f]">
            <motion.div
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-100px' }}
                transition={{ duration: 0.8 }}
            >
                {/* Section Header */}
                <div className="text-center mb-12">
                    <h2 className="text-4xl md:text-5xl font-light tracking-wide mb-4">
                        <span className="gradient-text">Galería</span>
                    </h2>
                    <p className="text-white/60 max-w-2xl mx-auto">
                        Momentos capturados. Atmósfera, platos y la esencia de nuestra fusión.
                    </p>
                </div>

                {/* Gallery Grid */}
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
                    {galleryImages.map((image, index) => (
                        <motion.div
                            key={image.id}
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            className={`relative overflow-hidden rounded-2xl cursor-pointer group ${index === 0 || index === 3 ? 'md:row-span-2' : ''
                                }`}
                            onMouseEnter={() => setHoveredId(image.id)}
                            onMouseLeave={() => setHoveredId(null)}
                        >
                            {/* Image */}
                            <div
                                className={`w-full transition-transform duration-500 ${index === 0 || index === 3 ? 'aspect-[3/4] md:aspect-auto md:h-full' : 'aspect-square'
                                    }`}
                            >
                                <img
                                    src={image.src}
                                    alt={image.alt}
                                    className={`w-full h-full object-cover transition-transform duration-500 ${hoveredId === image.id ? 'scale-110' : 'scale-100'
                                        }`}
                                    loading="lazy"
                                />
                            </div>

                            {/* Overlay */}
                            <div
                                className={`absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent transition-opacity duration-300 ${hoveredId === image.id ? 'opacity-100' : 'opacity-0'
                                    }`}
                            />

                            {/* Glow Effect on Hover */}
                            <div
                                className={`absolute inset-0 transition-opacity duration-500 pointer-events-none ${hoveredId === image.id ? 'opacity-100' : 'opacity-0'
                                    }`}
                                style={{
                                    boxShadow: 'inset 0 0 60px rgba(0, 255, 255, 0.2), inset 0 0 60px rgba(255, 0, 255, 0.1)',
                                }}
                            />

                            {/* Category Badge */}
                            <div
                                className={`absolute bottom-4 left-4 transition-all duration-300 ${hoveredId === image.id ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
                                    }`}
                            >
                                <span className="text-xs uppercase tracking-wider text-white/80 bg-black/50 backdrop-blur-sm px-3 py-1.5 rounded-full">
                                    {image.category}
                                </span>
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* Bottom Text */}
                <motion.p
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.5 }}
                    className="text-center text-white/40 text-sm mt-8"
                >
                    Síguenos en Instagram para más momentos @sedayolivo
                </motion.p>
            </motion.div>
        </section>
    );
}
