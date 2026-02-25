export default function Footer() {
    return (
        <footer className="bg-slate-950 border-t border-slate-800 py-12 px-4 text-center">
            <div className="max-w-4xl mx-auto flex flex-col items-center justify-center">
                <div className="mb-6 flex items-center justify-center space-x-2">
                    <span className="text-2xl font-extrabold tracking-tight">
                        Arena <span className="text-secondary">Zero 87</span>
                    </span>
                </div>

                <p className="text-slate-400 mb-2">
                    Localização: Garanhuns – PE
                </p>

                <div className="w-16 h-1 bg-secondary/30 rounded-full my-6"></div>

                <p className="text-cyan-100/70 text-sm md:text-base font-medium max-w-2xl text-center leading-relaxed mb-4">
                    Material desenvolvido no treinamento de Código sem Fronteiras: Desenvolvimento WEB com IA, ministrado por Eliakim Rocha na data de 25/02/2026.
                </p>

                <p className="text-slate-500 text-xs md:text-sm">
                    &copy; 2026 Arena Zero 87. Todos os direitos reservados.
                </p>
            </div>
        </footer>
    );
}
