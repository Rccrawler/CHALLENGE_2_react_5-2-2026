'use client';

import { motion } from 'framer-motion';
import { smoothScrollTo } from '@/lib/smoothScroll';

interface HeroOverlaysProps {
    progress: number;
}

interface OverlayContent {
    range: [number, number];
    heading?: string;
    subheading?: string;
    message?: string;
    microcopy?: string;
    cta?: { text: string; target: string }[];
}

const overlayContents: OverlayContent[] = [
    {
        range: [0, 0.15],
        heading: 'SEDA & OLIVO',
        subheading: 'Donde el Sol se encuentra con el Dragón.',
        cta: [{ text: 'Explorar menú', target: 'menu' }],
    },
    {
        range: [0.25, 0.45],
        message: 'Tapas para compartir. Técnica japonesa. Alma mediterránea.',
        microcopy: 'Sabores limpios, contrastes precisos, ambiente eléctrico.',
    },
    {
        range: [0.55, 0.75],
        message: 'De cita a celebración: un lugar para venir con ganas.',
        microcopy: 'Cócteles, luz azul, neón magenta y platos firma.',
    },
    {
        range: [0.85, 1],
        cta: [
            { text: 'Reservar mesa', target: 'reservas' },
            { text: 'Ver carta', target: 'menu' },
        ],
    },
];

function getOpacity(progress: number, range: [number, number]): number {
    const [start, end] = range;
    const fadeIn = 0.05;
    const fadeOut = 0.05;

    if (progress < start) return 0;
    if (progress > end) return 0;
    if (progress < start + fadeIn) return (progress - start) / fadeIn;
    if (progress > end - fadeOut) return (end - progress) / fadeOut;
    return 1;
}

export default function HeroOverlays({ progress }: HeroOverlaysProps) {
    return (
        <div className="absolute inset-0 pointer-events-none flex items-center justify-center">
            {overlayContents.map((content, index) => {
                const opacity = getOpacity(progress, content.range);

                if (opacity === 0) return null;

                return (
                    <motion.div
                        key={index}
                        className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center"
                        style={{ opacity }}
                        initial={false}
                    >
                        {/* Main Heading */}
                        {content.heading && (
                            <motion.h1
                                className="text-5xl md:text-7xl lg:text-8xl font-light tracking-[0.2em] mb-4"
                                style={{
                                    textShadow: '0 0 40px rgba(0, 255, 255, 0.5), 0 0 80px rgba(255, 0, 255, 0.3)',
                                    transform: `translateY(${(1 - opacity) * 20}px)`,
                                    filter: `blur(${(1 - opacity) * 4}px)`,
                                }}
                            >
                                <span className="gradient-text">{content.heading}</span>
                            </motion.h1>
                        )}

                        {/* Subheading */}
                        {content.subheading && (
                            <motion.p
                                className="text-lg md:text-xl text-white/80 font-light tracking-wider mb-8"
                                style={{
                                    transform: `translateY(${(1 - opacity) * 15}px)`,
                                    filter: `blur(${(1 - opacity) * 3}px)`,
                                }}
                            >
                                {content.subheading}
                            </motion.p>
                        )}

                        {/* Message */}
                        {content.message && (
                            <motion.h2
                                className="text-2xl md:text-4xl lg:text-5xl font-light tracking-wide mb-4 max-w-4xl"
                                style={{
                                    textShadow: '0 0 30px rgba(255, 255, 255, 0.2)',
                                    transform: `translateY(${(1 - opacity) * 20}px)`,
                                    filter: `blur(${(1 - opacity) * 4}px)`,
                                }}
                            >
                                {content.message}
                            </motion.h2>
                        )}

                        {/* Microcopy */}
                        {content.microcopy && (
                            <motion.p
                                className="text-base md:text-lg text-white/60 font-light tracking-wider max-w-2xl"
                                style={{
                                    transform: `translateY(${(1 - opacity) * 15}px)`,
                                    filter: `blur(${(1 - opacity) * 3}px)`,
                                }}
                            >
                                {content.microcopy}
                            </motion.p>
                        )}

                        {/* CTAs */}
                        {content.cta && (
                            <motion.div
                                className="flex flex-col sm:flex-row gap-4 mt-8 pointer-events-auto"
                                style={{
                                    transform: `translateY(${(1 - opacity) * 20}px)`,
                                    filter: `blur(${(1 - opacity) * 3}px)`,
                                }}
                            >
                                {content.cta.map((button, btnIndex) => (
                                    <button
                                        key={btnIndex}
                                        onClick={() => smoothScrollTo(button.target)}
                                        className={btnIndex === 0 ? 'btn-primary' : 'btn-secondary'}
                                        aria-label={button.text}
                                    >
                                        {button.text}
                                    </button>
                                ))}
                            </motion.div>
                        )}
                    </motion.div>
                );
            })}

            {/* Scroll Indicator - Only show at start */}
            {progress < 0.1 && (
                <motion.div
                    className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 1, duration: 0.5 }}
                >
                    <span className="text-white/40 text-xs tracking-widest uppercase">Scroll</span>
                    <motion.div
                        className="w-6 h-10 border border-white/30 rounded-full flex justify-center pt-2"
                        animate={{ opacity: [0.3, 0.8, 0.3] }}
                        transition={{ duration: 2, repeat: Infinity }}
                    >
                        <motion.div
                            className="w-1 h-2 bg-white/60 rounded-full"
                            animate={{ y: [0, 12, 0] }}
                            transition={{ duration: 2, repeat: Infinity }}
                        />
                    </motion.div>
                </motion.div>
            )}
        </div>
    );
}
