"use client";

import { motion } from "framer-motion";
import { Check } from "lucide-react";

export default function Pricing() {
    const plans = [
        {
            name: "1 Categoria",
            price: "60,00",
            features: ["Acesso a uma categoria", "Kit Atleta básico", "Acesso à estrutura do evento"],
            highlight: false,
        },
        {
            name: "2 Categorias",
            price: "100,00",
            features: ["Acesso a duas categorias", "Kit Atleta Premium", "Acesso à estrutura do evento", "Melhor custo-benefício"],
            highlight: true,
        },
    ];

    return (
        <section id="inscricao" className="py-24 px-4 bg-tertiary">
            <div className="max-w-5xl mx-auto">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-5xl font-extrabold mb-4 text-white">Valores de Inscrição</h2>
                    <p className="text-sky-200 text-lg max-w-2xl mx-auto">
                        Escolha a melhor modalidade para você e garanta sua vaga no maior torneio de Beach Tennis de Garanhuns.
                    </p>
                </div>

                <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
                    {plans.map((plan, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.2, duration: 0.5 }}
                            className={`relative rounded-3xl p-8 border backdrop-blur-md transition-all ${plan.highlight
                                ? "bg-primary border-secondary shadow-[0_0_40px_rgba(253,224,71,0.2)] transform md:-translate-y-4"
                                : "bg-sky-800/40 border-sky-600/50"
                                }`}
                        >
                            {plan.highlight && (
                                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-secondary text-blue-900 font-extrabold px-6 py-1.5 rounded-full text-sm shadow-md uppercase tracking-wide">
                                    MAIS POPULAR
                                </div>
                            )}

                            <h3 className="text-2xl font-bold mb-2 text-white">{plan.name}</h3>
                            <div className="mb-6 text-white">
                                <span className="text-5xl font-black tracking-tight">R$ {plan.price}</span>
                            </div>

                            <ul className="mb-8 space-y-4">
                                {plan.features.map((feature, i) => (
                                    <li key={i} className="flex items-center gap-3 text-sky-100 font-medium">
                                        <Check className="text-secondary w-5 h-5 shrink-0" />
                                        <span>{feature}</span>
                                    </li>
                                ))}
                            </ul>

                            <button
                                className={`w-full py-4 rounded-xl font-bold transition-all uppercase tracking-wider ${plan.highlight
                                    ? "bg-secondary text-blue-900 hover:bg-white hover:scale-105 active:scale-95 shadow-lg"
                                    : "bg-sky-700 text-white hover:bg-sky-600"
                                    }`}
                            >
                                Garantir Vaga
                            </button>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
