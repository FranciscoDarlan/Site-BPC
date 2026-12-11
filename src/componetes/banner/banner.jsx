import { useEffect, useState } from "react";

const arquivos = import.meta.glob(
    "/public/banner/*.{png,jpg,jpeg,webp,PNG,JPG,JPEG,WEBP}"
);

const banners = Object.keys(arquivos).map((caminho) =>
    caminho.replace("/public", "")
);

export default function Banner() {
    const [atual, setAtual] = useState(0);

    const anterior = () =>
        setAtual((prev) => (prev === 0 ? banners.length - 1 : prev - 1));

    const proximo = () =>
        setAtual((prev) => (prev === banners.length - 1 ? 0 : prev + 1));

    useEffect(() => {
        if (banners.length <= 1) return;
        const timer = setInterval(proximo, 8000);
        return () => clearInterval(timer);
    }, [atual]);

    if (banners.length === 0) return null;

    return (
        <div className="w-full bg-[#1e1e1e]">
            <div className="relative max-w-7xl mx-auto h-52 sm:h-80 lg:h-[50vh] overflow-hidden group">
                <div className="flex h-full transition-transform duration-700 ease-in-out" style={{ transform: `translateX(-${atual * 100}%)` }} >
                    {banners.map((src, index) => (
                        <img key={src} src={src} alt={`Banner ${index + 1}`} className="w-full h-full object-contain shrink-0" />
                    ))}
                </div>

                {banners.length > 1 && (
                    <>
                        <button onClick={anterior} aria-label="Banner anterior" className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 flex items-center justify-center rounded-full bg-black/40 hover:bg-black/70 text-white text-xl sm:opacity-0 sm:group-hover:opacity-100 transition cursor-pointer" >
                            ‹
                        </button>

                        <button onClick={proximo} aria-label="Próximo banner" className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 flex items-center justify-center rounded-full bg-black/40 hover:bg-black/70 text-white text-xl sm:opacity-0 sm:group-hover:opacity-100 transition cursor-pointer" >
                            ›
                        </button>

                        <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-2">
                            {banners.map((_, index) => (
                                <button key={index} onClick={() => setAtual(index)} aria-label={`Ir para banner ${index + 1}`} className={`h-2 rounded-full transition-all cursor-pointer ${atual === index ? "w-6 bg-[#bc2c2d]" : "w-2 bg-white/50 hover:bg-white"}`}
                                />
                            ))}
                        </div>
                    </>
                )}
            </div>
        </div>
    );
}