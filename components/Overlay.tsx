"use client";

import { useScroll, useMotionValueEvent, motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";

export default function Overlay() {
    const { scrollYProgress } = useScroll();
    const [phase, setPhase] = useState("hero");

    useMotionValueEvent(scrollYProgress, "change", (latest) => {
        if (latest < 0.33) setPhase("hero");
        else if (latest < 0.66) setPhase("design");
        else setPhase("engine");
    });

    return (
        <div className="fixed top-0 left-0 w-full h-full pointer-events-none z-10 flex flex-col justify-between p-6 md:p-12 text-white mix-blend-difference">
            {/* Header */}
            <div className="flex justify-between items-start">
                <h1 className="text-xl md:text-2xl font-bold tracking-widest uppercase">Lamborghini</h1>
                <div className="text-right">
                    <p className="text-[10px] md:text-xs text-gray-400 uppercase">Model</p>
                    <p className="text-lg md:text-xl font-bold">Huracán</p>
                </div>
            </div>

            {/* Dynamic Content */}
            <div className="absolute top-1/2 left-6 md:left-12 -translate-y-1/2 max-w-xs md:max-w-lg">
                <AnimatePresence mode="wait">
                    {phase === "hero" && (
                        <motion.div
                            key="hero"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -20 }}
                            transition={{ duration: 0.5 }}
                        >
                            <h2 className="text-5xl md:text-8xl font-black uppercase leading-none mb-4">
                                Beyond <br /> Speed
                            </h2>
                            <p className="text-lg md:text-2xl font-light mb-8">₹4.5 Crore Ex-Showroom</p>
                            <button className="pointer-events-auto px-6 py-2 md:px-8 md:py-3 border border-white hover:bg-white hover:text-black transition-colors uppercase tracking-widest text-xs md:text-sm">
                                Inquire Now
                            </button>
                        </motion.div>
                    )}

                    {phase === "design" && (
                        <motion.div
                            key="design"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -20 }}
                            transition={{ duration: 0.5 }}
                        >
                            <h2 className="text-4xl md:text-6xl font-black uppercase leading-none mb-4">
                                Sculpted by <br /> Wind
                            </h2>
                            <p className="text-sm md:text-xl font-light text-gray-300">
                                Aerodynamic Italian design with hexagonal styling language and aggressive body lines responsible for the highest downforce in its class.
                            </p>
                        </motion.div>
                    )}

                    {phase === "engine" && (
                        <motion.div
                            key="engine"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -20 }}
                            transition={{ duration: 0.5 }}
                        >
                            <h2 className="text-4xl md:text-6xl font-black uppercase leading-none mb-4">
                                V10 Power
                            </h2>
                            <ul className="space-y-4 text-sm md:text-xl">
                                <li className="flex items-center gap-4">
                                    <span className="text-gray-400 uppercase text-[10px] md:text-xs">Engine</span>
                                    <span className="font-bold">5.2L Naturally Aspirated</span>
                                </li>
                                <li className="flex items-center gap-4">
                                    <span className="text-gray-400 uppercase text-[10px] md:text-xs">Power</span>
                                    <span className="font-bold">630 HP @ 8,000 RPM</span>
                                </li>
                                <li className="flex items-center gap-4">
                                    <span className="text-gray-400 uppercase text-[10px] md:text-xs">0-100 km/h</span>
                                    <span className="font-bold">2.9 Seconds</span>
                                </li>
                            </ul>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>

            {/* Footer / Progress */}
            <div className="w-full flex justify-between items-end">
                <div className="flex gap-2">
                    {['hero', 'design', 'engine'].map((p) => (
                        <div key={p} className={`h-1 w-8 md:w-12 transition-colors duration-300 ${phase === p ? 'bg-white' : 'bg-gray-700'}`} />
                    ))}
                </div>
                <p className="text-[10px] md:text-xs uppercase text-gray-500">Scroll to Explore</p>
            </div>
        </div>
    );
}
