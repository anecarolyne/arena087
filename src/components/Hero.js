"use client";

import { motion } from "framer-motion";
import { Calendar, MapPin } from "lucide-react";
import Countdown from "./Countdown";

export default function Hero() {
    return (
        <section className="relative min-h-screen flex flex-col justify-center pt-24 pb-16 px-4 overflow-hidden bg-gradient-to-br from-primary via-blue-500 to-tertiary text-foreground">
            {/* Abstract Background Decoration */}
            <div className="absolute top-[-10%] left-[-10%] w-96 h-96 bg-white/20 blur-[120px] rounded-full pointer-events-none" />
            <div className="absolute bottom-[-10%] right-[-10%] w-96 h-96 bg-secondary/30 blur-[120px] rounded-full pointer-events-none" />

            <div className="z-10 max-w-7xl mx-auto flex flex-col lg:flex-row items-center justify-between gap-12 w-full">

                {/* Text Content */}
                <div className="flex-1 text-center lg:text-left">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.6, ease: "easeOut" }}
                        className="mb-6 flex justify-center lg:justify-start"
                    >
                        <div className="inline-block bg-white/20 border border-white/30 rounded-full px-4 py-1.5 text-white font-bold text-sm tracking-wide uppercase shadow-lg backdrop-blur-sm">
                            🏆 Torneio Oficial 2026
                        </div>
                    </motion.div>

                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6 drop-shadow-md"
                    >
                        Arena <span className="text-secondary drop-shadow-[0_0_15px_rgba(253,224,71,0.6)]">Zero 87</span>
                        <br className="hidden md:block" /> Beach Tennis
                    </motion.h1>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.4 }}
                        className="flex flex-col md:flex-row items-center justify-center lg:justify-start gap-4 md:gap-8 text-lg md:text-xl text-white/90 mb-10 font-medium"
                    >
                        <div className="flex items-center gap-2 bg-black/20 px-4 py-2 rounded-lg backdrop-blur-sm">
                            <Calendar className="text-secondary w-6 h-6" />
                            <span>11 e 12 de Abril, 2026</span>
                        </div>
                        <div className="flex items-center gap-2 bg-black/20 px-4 py-2 rounded-lg backdrop-blur-sm">
                            <MapPin className="text-secondary w-6 h-6" />
                            <span>Garanhuns, PE</span>
                        </div>
                    </motion.div>

                    <Countdown />

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.8 }}
                        className="mt-12 flex justify-center lg:justify-start"
                    >
                        <a
                            href="#inscricao"
                            className="group relative inline-flex items-center justify-center px-8 py-4 font-black text-blue-900 bg-secondary rounded-full overflow-hidden transition-all hover:scale-105 active:scale-95 shadow-[0_0_20px_rgba(253,224,71,0.5)] hover:shadow-[0_0_40px_rgba(253,224,71,0.8)]"
                        >
                            <span className="relative z-10 flex items-center gap-2 text-xl uppercase tracking-wider">
                                👉 Inscreva-se Agora
                            </span>
                            <div className="absolute inset-0 h-full w-full scale-0 rounded-full transition-all duration-300 group-hover:scale-100 group-hover:bg-white/40"></div>
                        </a>
                    </motion.div>
                </div>

                {/* Hero Images Area */}
                <motion.div
                    initial={{ opacity: 0, x: 50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8, delay: 0.3 }}
                    className="flex-1 relative hidden md:block w-full max-w-lg"
                >
                    <div className="relative z-10 rounded-3xl overflow-hidden shadow-2xl border-4 border-white/20 transform rotate-2 hover:rotate-0 transition-transform duration-500">
                        <img
                            src="/images/beach_tennis_action_player_1772042191838.png"
                            alt="Jogador de Beach Tennis"
                            className="w-full h-auto object-cover hover:scale-110 transition-transform duration-700"
                        />
                    </div>

                    <motion.img
                        src="/images/beach_tennis_hero_rackets_1772042144708.png"
                        alt="Raquetes de Beach Tennis"
                        className="absolute -bottom-16 -left-16 w-64 h-auto z-20 drop-shadow-[0_20px_20px_rgba(0,0,0,0.5)]"
                        animate={{
                            y: [0, -20, 0],
                            rotate: [-5, 5, -5]
                        }}
                        transition={{
                            duration: 4,
                            repeat: Infinity,
                            ease: "easeInOut"
                        }}
                    />
                </motion.div>

            </div>
        </section>
    );
}
