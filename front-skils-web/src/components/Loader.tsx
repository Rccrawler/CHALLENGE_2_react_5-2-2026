'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface LoaderProps {
    progress: number;
    isComplete: boolean;
}

export default function Loader({ progress, isComplete }: LoaderProps) {
    const [show, setShow] = useState(true);

    useEffect(() => {
        if (isComplete) {
            const timer = setTimeout(() => setShow(false), 500);
            return () => clearTimeout(timer);
        }
    }, [isComplete]);

    return (
        <AnimatePresence>
            {show && (
                <motion.div
                    initial={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.5 }}
                    className="fixed inset-0 z-50 flex flex-col items-center justify-center"
                    style={{
                        background: 'linear-gradient(135deg, #0a0a0f 0%, #1a1a2e 50%, #0a0a0f 100%)',
                    }}
                >
                    {/* Logo */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        className="mb-8"
                    >
                        <h1 className="text-4xl md:text-5xl font-light tracking-[0.3em] gradient-text">
                            SEDA & OLIVO
                        </h1>
                        <p className="text-center text-sm text-white/50 mt-2 tracking-widest">
                            FUSION RESTAURANT
                        </p>
                    </motion.div>

                    {/* Progress Bar Container */}
                    <div className="w-64 md:w-80">
                        {/* Progress Bar */}
                        <div className="h-1 bg-white/10 rounded-full overflow-hidden">
                            <motion.div
                                className="h-full rounded-full"
                                style={{
                                    background: 'linear-gradient(90deg, #00ffff, #ff00ff)',
                                }}
                                initial={{ width: 0 }}
                                animate={{ width: `${progress}%` }}
                                transition={{ duration: 0.3, ease: 'easeOut' }}
                            />
                        </div>

                        {/* Progress Text */}
                        <motion.p
                            className="text-center text-white/60 text-sm mt-4 font-mono"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.3 }}
                        >
                            {Math.round(progress)}%
                        </motion.p>
                    </div>

                    {/* Loading Message */}
                    <motion.p
                        className="absolute bottom-12 text-white/40 text-xs tracking-wider"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.5 }}
                    >
                        Preparando tu experiencia...
                    </motion.p>

                    {/* Decorative Elements */}
                    <div
                        className="absolute top-1/4 left-1/4 w-32 h-32 rounded-full opacity-20 blur-3xl"
                        style={{ background: 'var(--neon-cyan)' }}
                    />
                    <div
                        className="absolute bottom-1/4 right-1/4 w-40 h-40 rounded-full opacity-20 blur-3xl"
                        style={{ background: 'var(--neon-magenta)' }}
                    />
                </motion.div>
            )}
        </AnimatePresence>
    );
}
