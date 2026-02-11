'use client';

import { motion } from 'framer-motion';
import { smoothScrollTo } from '@/lib/smoothScroll';

interface MenuItem {
    name: string;
    description: string;
    price: string;
    isSignature?: boolean;
}

interface MenuCategory {
    title: string;
    items: MenuItem[];
}

const menuData: MenuCategory[] = [
    {
        title: 'Tapas Fusión',
        items: [
            { name: 'Gyoza de Rabo de Toro', description: 'Masa artesanal, relleno braseado 12h, salsa ponzu trufa', price: '16€', isSignature: true },
            { name: 'Tataki de Atún Mediterráneo', description: 'Atún rojo, tomate seco, albahaca crispy, aceite arbequina', price: '19€' },
            { name: 'Tempura de Flor de Calabacín', description: 'Rellena de queso de cabra, miel de romero', price: '14€' },
            { name: 'Pulpo a la Brasa Nikkei', description: 'Pulpo gallego, puré de ají amarillo, chimichurri wasabi', price: '22€', isSignature: true },
        ],
    },
    {
        title: 'Bento Mediterráneo',
        items: [
            { name: 'Bento del Dragón', description: 'Sashimi variado, arroz salvaje, edamame, encurtidos casa', price: '38€', isSignature: true },
            { name: 'Bento del Sol', description: 'Lubina al miso blanco, verduras grilladas, arroz al azafrán', price: '32€' },
            { name: 'Bento Vegetal', description: 'Tofu sedoso marinado, verduras de temporada, arroz negro', price: '26€' },
        ],
    },
    {
        title: 'Cócteles Signature',
        items: [
            { name: 'Tokyo Sunset', description: 'Sake, yuzu, granada, espuma de jazmín', price: '14€' },
            { name: 'Santorini Blue', description: 'Gin griego, licor de violeta, limón, agua de rosas', price: '14€' },
            { name: 'Seda & Olivo', description: 'Vodka infusionado aceite oliva, vermut, twist naranja', price: '16€' },
        ],
    },
    {
        title: 'Postres con Giro',
        items: [
            { name: 'Mochi de Tarta de Queso', description: 'Textura japonesa, corazón San Sebastián, coulis frutos rojos', price: '12€' },
            { name: 'Tempura de Plátano', description: 'Helado de miso caramelo, crumble de sésamo negro', price: '11€' },
        ],
    },
];

export default function MenuSection() {
    return (
        <section id="menu" className="section bg-gradient-to-b from-[#0a0a0f] to-[#0f0f1a]">
            <motion.div
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-100px' }}
                transition={{ duration: 0.8 }}
            >
                {/* Section Header */}
                <div className="text-center mb-16">
                    <h2 className="text-4xl md:text-5xl font-light tracking-wide mb-4">
                        <span className="gradient-text">Nuestra Carta</span>
                    </h2>
                    <p className="text-white/60 max-w-2xl mx-auto">
                        Técnica japonesa, producto mediterráneo. Cada plato cuenta una historia de encuentro entre dos mundos.
                    </p>
                </div>

                {/* Menu Categories */}
                <div className="grid gap-12 md:gap-16">
                    {menuData.map((category, catIndex) => (
                        <motion.div
                            key={category.title}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, delay: catIndex * 0.1 }}
                        >
                            {/* Category Title */}
                            <h3 className="text-2xl md:text-3xl font-light mb-8 flex items-center gap-4">
                                <span className="text-white/90">{category.title}</span>
                                <span className="flex-1 h-px bg-gradient-to-r from-white/20 to-transparent" />
                            </h3>

                            {/* Items Grid */}
                            <div className="grid gap-6 md:grid-cols-2">
                                {category.items.map((item, itemIndex) => (
                                    <motion.div
                                        key={item.name}
                                        initial={{ opacity: 0, x: -20 }}
                                        whileInView={{ opacity: 1, x: 0 }}
                                        viewport={{ once: true }}
                                        transition={{ duration: 0.4, delay: itemIndex * 0.05 }}
                                        className={`group p-6 rounded-2xl transition-all duration-300 cursor-pointer ${item.isSignature
                                                ? 'glass neon-glow hover:scale-[1.02]'
                                                : 'hover:bg-white/5'
                                            }`}
                                    >
                                        <div className="flex justify-between items-start gap-4 mb-2">
                                            <div className="flex items-center gap-3">
                                                <h4 className="text-lg font-medium text-white group-hover:text-cyan-300 transition-colors">
                                                    {item.name}
                                                </h4>
                                                {item.isSignature && (
                                                    <span className="text-xs px-2 py-1 rounded-full bg-gradient-to-r from-cyan-500/20 to-fuchsia-500/20 text-cyan-300 border border-cyan-500/30">
                                                        Firma
                                                    </span>
                                                )}
                                            </div>
                                            <span className="text-lg font-semibold gradient-text whitespace-nowrap">
                                                {item.price}
                                            </span>
                                        </div>
                                        <p className="text-white/50 text-sm leading-relaxed">
                                            {item.description}
                                        </p>
                                    </motion.div>
                                ))}
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* CTA */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.3 }}
                    className="mt-16 text-center"
                >
                    <button
                        onClick={() => smoothScrollTo('reservas')}
                        className="btn-primary"
                    >
                        Reservar mesa
                    </button>
                </motion.div>
            </motion.div>
        </section>
    );
}
