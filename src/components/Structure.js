"use client";

import { motion } from "framer-motion";
import { UtensilsCrossed, Beer, Music } from "lucide-react";

export default function Structure() {
    const amenities = [
        {
            title: "Lanchonete",
            icon: <UtensilsCrossed className="w-6 h-6 text-secondary" />,
            items: ["Espetinho", "Batata Frita", "Hambúrguer", "E muitas outras opções"],
            image: "/images/event_food_snacks_1772042346506.png"
        },
        {
            title: "Bebidas Geladas",
            icon: <Beer className="w-6 h-6 text-secondary" />,
            items: ["Cerveja", "Água de Coco", "Refrigerante", "Energéticos e mais"],
            image: "/images/event_drinks_beers_1772042404853.png"
        },
        {
            title: "Atração Especial",
            icon: <Music className="w-6 h-6 text-secondary" />,
            items: ["Pagodinho ao vivo", "Música o dia todo", "Clima agradável", "Diversão garantida"],
            image: "/images/event_live_music_1772043497598.png"
        },
    ];

    return (
        <section className="py-24 px-4 bg-tertiary relative overflow-hidden">
            <div className="absolute top-[20%] right-[-5%] w-64 h-64 bg-secondary/20 blur-[100px] rounded-full pointer-events-none" />

            <div className="max-w-7xl mx-auto relative z-10">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-5xl font-extrabold mb-4 text-white">Estrutura do Evento</h2>
                    <p className="text-sky-200 text-lg max-w-2xl mx-auto">
                        Além de muito esporte, preparamos uma estrutura incrível para você e sua família aproveitarem o final de semana.
                    </p>
                </div>

                <div className="grid md:grid-cols-3 gap-8">
                    {amenities.map((amenity, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.2, duration: 0.5 }}
                            className="bg-primary/50 border border-sky-500/30 rounded-3xl overflow-hidden hover:bg-primary transition-colors hover:shadow-2xl hover:-translate-y-2 group"
                        >
                            {amenity.image ? (
                                <div className="w-full h-48 overflow-hidden relative">
                                    <img
                                        src={amenity.image}
                                        alt={amenity.title}
                                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-primary/90 to-transparent"></div>
                                    <div className="absolute bottom-4 left-6 flex items-center gap-3">
                                        <div className="p-2 bg-black/40 backdrop-blur-md rounded-xl border border-white/10">
                                            {amenity.icon}
                                        </div>
                                    </div>
                                </div>
                            ) : (
                                <div className="w-full h-48 bg-sky-800/50 flex flex-col items-center justify-center relative overflow-hidden">
                                    <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI4IiBoZWlnaHQ9IjgiPgo8cmVjdCB3aWR0aD0iOCIgaGVpZ2h0PSI4IiBmaWxsPSIjMDM2OWExIj48L3JlY3Q+CjxwYXRoIGQ9Ik0wIDBMOCA4Wk04IDBMMCA4WiIgc3Ryb2tlPSIjMDBlNWZmIiBzdHJva2Utd2lkdGg9IjEuNSIgc3Ryb2tlLW9wYWNpdHk9IjAuMDUiPjwvcGF0aD4KPC9zdmc+')] opacity-50"></div>
                                    <motion.div
                                        animate={{ rotate: 360 }}
                                        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                                        className="p-4 bg-black/20 backdrop-blur-md rounded-full border border-secondary/20 z-10"
                                    >
                                        <Music className="w-12 h-12 text-secondary" />
                                    </motion.div>
                                </div>
                            )}

                            <div className="p-8 pt-6">
                                <h3 className="text-2xl font-bold mb-4 text-white flex items-center gap-2">
                                    {!amenity.image && amenity.icon}
                                    {amenity.title}
                                </h3>
                                <ul className="space-y-3">
                                    {amenity.items.map((item, i) => (
                                        <li key={i} className="flex items-center gap-3 text-sky-100 font-medium">
                                            <div className="w-2 h-2 rounded-full bg-secondary"></div>
                                            <span>{item}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
