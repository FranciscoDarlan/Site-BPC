export default function Footer() {
    return (
        <footer className="w-full bg-white border-t border-gray-100">
            <div className="max-w-7xl mx-auto px-4 py-6 sm:px-8 flex flex-col items-center gap-1.5 text-center">
                <div className="flex items-center gap-1.5 mb-1">
                    <img className="h-7 w-7" src="/favicon.ico" alt="Logo BPC" />
                    <span className="font-black tracking-tight text-xl text-[#bc2c2d]">
                        BPC
                    </span>
                </div>

                <p className="text-xs sm:text-sm font-medium text-gray-700">
                    © {new Date().getFullYear()} BPC — Polo Profissionalizante
                </p>
                <span className="text-xs text-gray-400">
                    Todos os direitos reservados.
                </span>
            </div>
        </footer>
    );
}