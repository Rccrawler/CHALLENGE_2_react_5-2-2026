'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
import Loader from './Loader';
import HeroOverlays from './HeroOverlays';

export default function CameraScroll() {
    const containerRef = useRef<HTMLDivElement>(null);
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const imagesRef = useRef<HTMLImageElement[]>([]);
    const frameIndexRef = useRef(0);
    const rafRef = useRef<number | null>(null);

    const [isLoading, setIsLoading] = useState(true);
    const [loadProgress, setLoadProgress] = useState(0);
    const [scrollProgress, setScrollProgress] = useState(0);
    const [manifestError, setManifestError] = useState(false);
    const [totalFrames, setTotalFrames] = useState(0);

    // Preload all images
    const preloadImages = useCallback(async (framePaths: string[]) => {
        const total = framePaths.length;
        setTotalFrames(total);
        let loaded = 0;

        const loadImage = (src: string): Promise<HTMLImageElement> => {
            return new Promise((resolve, reject) => {
                const img = new Image();
                img.onload = () => {
                    loaded++;
                    setLoadProgress((loaded / total) * 100);
                    resolve(img);
                };
                img.onerror = reject;
                img.src = src;
            });
        };

        try {
            const images = await Promise.all(framePaths.map(loadImage));
            imagesRef.current = images;
            setIsLoading(false);
        } catch (error) {
            console.error('Error loading images:', error);
            setIsLoading(false);
        }
    }, []);

    // Fetch manifest and preload
    useEffect(() => {
        fetch('/frames/manifest.json')
            .then(res => {
                if (!res.ok) throw new Error('Manifest not found');
                return res.json();
            })
            .then((framePaths: string[]) => {
                preloadImages(framePaths);
            })
            .catch(() => {
                setManifestError(true);
                setIsLoading(false);
            });
    }, [preloadImages]);

    // Draw frame to canvas
    const drawFrame = useCallback((index: number) => {
        const canvas = canvasRef.current;
        const ctx = canvas?.getContext('2d');
        const images = imagesRef.current;

        if (!canvas || !ctx || !images.length) return;

        const img = images[Math.min(index, images.length - 1)];
        if (!img) return;

        // Get device pixel ratio with cap for mobile
        const dpr = Math.min(window.devicePixelRatio || 1, 2);

        // Set canvas size
        const rect = canvas.getBoundingClientRect();
        canvas.width = rect.width * dpr;
        canvas.height = rect.height * dpr;
        ctx.scale(dpr, dpr);

        // Clear canvas
        ctx.fillStyle = '#0a0a0f';
        ctx.fillRect(0, 0, rect.width, rect.height);

        // Calculate "contain" sizing
        const imgAspect = img.width / img.height;
        const canvasAspect = rect.width / rect.height;

        let drawWidth: number, drawHeight: number, offsetX: number, offsetY: number;

        if (imgAspect > canvasAspect) {
            drawWidth = rect.width;
            drawHeight = rect.width / imgAspect;
            offsetX = 0;
            offsetY = (rect.height - drawHeight) / 2;
        } else {
            drawHeight = rect.height;
            drawWidth = rect.height * imgAspect;
            offsetX = (rect.width - drawWidth) / 2;
            offsetY = 0;
        }

        ctx.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);
    }, []);

    // Handle scroll
    useEffect(() => {
        if (isLoading || manifestError) return;

        const handleScroll = () => {
            const container = containerRef.current;
            if (!container) return;

            const rect = container.getBoundingClientRect();
            const scrollHeight = container.offsetHeight - window.innerHeight;
            const scrolled = Math.max(0, -rect.top);
            const progress = Math.min(1, Math.max(0, scrolled / scrollHeight));

            setScrollProgress(progress);

            const newFrameIndex = Math.floor(progress * (totalFrames - 1));

            if (newFrameIndex !== frameIndexRef.current) {
                frameIndexRef.current = newFrameIndex;

                if (rafRef.current) {
                    cancelAnimationFrame(rafRef.current);
                }

                rafRef.current = requestAnimationFrame(() => {
                    drawFrame(newFrameIndex);
                });
            }
        };

        // Initial draw
        drawFrame(0);

        window.addEventListener('scroll', handleScroll, { passive: true });
        window.addEventListener('resize', () => drawFrame(frameIndexRef.current), { passive: true });

        return () => {
            window.removeEventListener('scroll', handleScroll);
            window.removeEventListener('resize', () => drawFrame(frameIndexRef.current));
            if (rafRef.current) {
                cancelAnimationFrame(rafRef.current);
            }
        };
    }, [isLoading, manifestError, totalFrames, drawFrame]);

    // Show error if manifest is missing
    if (manifestError) {
        return (
            <div className="h-screen flex items-center justify-center bg-[#0a0a0f]">
                <div className="text-center p-8 glass rounded-2xl max-w-md mx-4">
                    <div className="text-4xl mb-4">⚠️</div>
                    <h2 className="text-xl font-semibold mb-2 gradient-text">
                        Falta generar manifest de frames
                    </h2>
                    <p className="text-white/60 text-sm mb-4">
                        Ejecuta el siguiente comando:
                    </p>
                    <code className="block bg-white/5 p-3 rounded-lg text-sm text-cyan-400 font-mono">
                        npm run predev
                    </code>
                </div>
            </div>
        );
    }

    return (
        <>
            <Loader progress={loadProgress} isComplete={!isLoading} />

            <div
                ref={containerRef}
                className="relative"
                style={{ height: '380vh' }}
            >
                {/* Sticky Canvas Container */}
                <div className="sticky top-0 h-screen w-full overflow-hidden">
                    <canvas
                        ref={canvasRef}
                        className="absolute inset-0 w-full h-full"
                        aria-hidden="true"
                    />

                    {/* Gradient Overlays for depth */}
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0f] via-transparent to-transparent opacity-30 pointer-events-none" />
                    <div className="absolute inset-0 bg-gradient-to-b from-[#0a0a0f] via-transparent to-transparent opacity-20 pointer-events-none" />

                    {/* Narrative Overlays */}
                    <HeroOverlays progress={scrollProgress} />
                </div>
            </div>
        </>
    );
}
