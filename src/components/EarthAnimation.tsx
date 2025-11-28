"use client";

import { motion } from "framer-motion";

export default function EarthAnimation() {
    return (
        <div className="relative w-64 h-64 md:w-96 md:h-96 flex items-center justify-center">
            {/* Atmosphere Glow - Enhanced */}
            <motion.div
                className="absolute inset-0 rounded-full bg-blue-400 opacity-30 blur-2xl"
                animate={{ scale: [1, 1.15, 1], opacity: [0.3, 0.5, 0.3] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            />

            {/* Heat Pulse - Warning Signal */}
            <motion.div
                className="absolute inset-[-20px] rounded-full bg-red-500 opacity-0 blur-3xl"
                animate={{ opacity: [0, 0.3, 0] }}
                transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            />

            {/* Earth Body */}
            <div className="relative w-full h-full rounded-full overflow-hidden shadow-2xl bg-ocean-blue border-4 border-blue-300/30">
                {/* 3D Shading Overlay */}
                <div className="absolute inset-0 rounded-full shadow-[inset_-20px_-20px_50px_rgba(0,0,0,0.5),inset_10px_10px_30px_rgba(255,255,255,0.2)] z-20 pointer-events-none"></div>

                {/* Continents (CSS Shapes for abstract look) */}
                <motion.div
                    className="absolute w-[200%] h-[100%] flex z-10"
                    animate={{ x: ["0%", "-50%"] }}
                    transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                >
                    {/* Pattern 1 */}
                    <div className="w-1/2 h-full relative">
                        <div className="absolute top-10 left-10 w-20 h-20 bg-forest-green rounded-full opacity-80 blur-sm"></div>
                        <div className="absolute top-40 left-30 w-32 h-24 bg-forest-green rounded-full opacity-80 blur-md"></div>
                        <div className="absolute bottom-20 right-20 w-24 h-24 bg-forest-green rounded-full opacity-80 blur-sm"></div>
                        <div className="absolute top-1/2 left-1/2 w-40 h-30 bg-forest-green rounded-full opacity-80 blur-md"></div>
                    </div>
                    {/* Pattern 2 (Duplicate for seamless loop) */}
                    <div className="w-1/2 h-full relative">
                        <div className="absolute top-10 left-10 w-20 h-20 bg-forest-green rounded-full opacity-80 blur-sm"></div>
                        <div className="absolute top-40 left-30 w-32 h-24 bg-forest-green rounded-full opacity-80 blur-md"></div>
                        <div className="absolute bottom-20 right-20 w-24 h-24 bg-forest-green rounded-full opacity-80 blur-sm"></div>
                        <div className="absolute top-1/2 left-1/2 w-40 h-30 bg-forest-green rounded-full opacity-80 blur-md"></div>
                    </div>
                </motion.div>

                {/* Clouds */}
                <motion.div
                    className="absolute w-[200%] h-[100%] top-0 left-0 opacity-40 z-10"
                    animate={{ x: ["-50%", "0%"] }}
                    transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
                >
                    <div className="w-1/2 h-full relative">
                        <div className="absolute top-20 left-20 w-32 h-10 bg-white rounded-full blur-xl"></div>
                        <div className="absolute bottom-40 right-40 w-40 h-12 bg-white rounded-full blur-xl"></div>
                    </div>
                    <div className="w-1/2 h-full relative">
                        <div className="absolute top-20 left-20 w-32 h-10 bg-white rounded-full blur-xl"></div>
                        <div className="absolute bottom-40 right-40 w-40 h-12 bg-white rounded-full blur-xl"></div>
                    </div>
                </motion.div>

                {/* Crisis Overlay - Red Alert */}
                <motion.div
                    className="absolute inset-0 bg-red-500 mix-blend-overlay z-10"
                    animate={{ opacity: [0, 0.4, 0] }}
                    transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                />
            </div>

            {/* "On Fire" Effect (Intensified) */}
            <motion.div
                className="absolute bottom-0 w-full bg-gradient-to-t from-red-600 via-orange-500/50 to-transparent rounded-b-full pointer-events-none z-30"
                style={{ height: "40%" }}
                animate={{
                    opacity: [0.4, 0.7, 0.4],
                    height: ["35%", "45%", "35%"]
                }}
                transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
            />
        </div>
    );
}
