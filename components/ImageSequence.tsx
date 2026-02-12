"use client";

import { useScroll, useTransform } from "framer-motion";
import { useEffect, useRef, useState } from "react";

const FRAME_COUNT = 181;

export default function ImageSequence() {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const [images, setImages] = useState<HTMLImageElement[]>([]);
    const [loadingProgress, setLoadingProgress] = useState(0);
    const { scrollYProgress } = useScroll();

    // Map scroll progress (0-1) to frame index (0-180)
    const currentIndex = useTransform(scrollYProgress, [0, 1], [1, FRAME_COUNT]);

    useEffect(() => {
        const loadImages = async () => {
            const loadedImages: HTMLImageElement[] = [];
            let loadedCount = 0;

            for (let i = 1; i <= FRAME_COUNT; i++) {
                const img = new Image();
                img.src = `/images/huracan/${i}.jpg`;
                await new Promise((resolve) => {
                    img.onload = () => {
                        loadedCount++;
                        setLoadingProgress(Math.round((loadedCount / FRAME_COUNT) * 100));
                        resolve(null);
                    };
                });
                loadedImages.push(img);
            }
            setImages(loadedImages);
        };

        loadImages();
    }, []);

    useEffect(() => {
        const render = () => {
            const canvas = canvasRef.current;
            const ctx = canvas?.getContext("2d");
            if (!canvas || !ctx || images.length === 0) return;

            const dpr = window.devicePixelRatio || 1;

            canvas.width = window.innerWidth * dpr;
            canvas.height = window.innerHeight * dpr;

            canvas.style.width = `${window.innerWidth}px`;
            canvas.style.height = `${window.innerHeight}px`;

            ctx.scale(dpr, dpr);
            ctx.imageSmoothingEnabled = true;
            ctx.imageSmoothingQuality = 'high';

            const index = Math.round(currentIndex.get()) - 1;
            const cleanIndex = Math.max(0, Math.min(index, FRAME_COUNT - 1));
            const img = images[cleanIndex];

            if (img) {
                // Calculations based on logical pixels
                const hRatio = window.innerWidth / img.width;
                const vRatio = window.innerHeight / img.height;
                const ratio = Math.max(hRatio, vRatio);
                const centerShift_x = (window.innerWidth - img.width * ratio) / 2;
                const centerShift_y = (window.innerHeight - img.height * ratio) / 2;

                ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
                ctx.drawImage(
                    img,
                    0,
                    0,
                    img.width,
                    img.height,
                    centerShift_x,
                    centerShift_y,
                    img.width * ratio,
                    img.height * ratio
                );
            }
            requestAnimationFrame(render);
        };

        const animationId = requestAnimationFrame(render);
        return () => cancelAnimationFrame(animationId);
    }, [images, currentIndex]);

    if (images.length < FRAME_COUNT) {
        return (
            <div className="fixed inset-0 z-50 flex items-center justify-center bg-black text-white">
                <div className="text-center">
                    <p className="text-2xl font-bold mb-4 uppercase tracking-widest">Loading Experience</p>
                    <div className="w-64 h-1 bg-gray-800 rounded-full overflow-hidden">
                        <div
                            className="h-full bg-white transition-all duration-100 ease-out"
                            style={{ width: `${loadingProgress}%` }}
                        />
                    </div>
                    <p className="mt-2 text-xs text-gray-500">{loadingProgress}%</p>
                </div>
            </div>
        );
    }

    return (
        <canvas
            ref={canvasRef}
            className="fixed top-0 left-0 w-full h-full object-cover z-0 contrast-125 saturate-110"
        />
    );
}
