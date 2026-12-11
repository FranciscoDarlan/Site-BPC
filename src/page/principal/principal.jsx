import { useEffect, useState } from "react";
import Perguntas from "../../componetes/pergunta/pergunta";
import Banner from "../../componetes/banner/banner";
import { matricula, perguntas, fotos } from "../../config/dados";

export default function Principal() {
    const [fotoAtiva, setFotoAtiva] = useState(1);

    useEffect(() => {
        document.title = "BPC - Principal";
    }, []);

    return (
        <>
            <Banner />

            <section className="w-full py-8 sm:py-12">
                <div className="max-w-7xl mx-auto px-4 sm:px-8">
                    <div className="flex flex-col items-center text-center gap-2 mb-8 sm:mb-12">
                        <h2 className="text-2xl sm:text-3xl lg:text-4xl uppercase font-black tracking-tight text-gray-800">
                            Curso Profissionalizante Bombeiro Civil
                        </h2>

                        <div className="h-1 w-16 bg-[#bc2c2d] rounded-full" />

                        <p className="text-sm sm:text-base font-medium text-[#bc2c2d]">
                            Conheça o Curso Profissionalizante em Bombeiro Civil
                        </p>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-12 items-center">
                        <div>
                            <p className="text-base sm:text-lg text-gray-600 leading-relaxed mb-6">
                                Seja um profissional em salvar vidas! O Bombeiro Civil é o
                                profissional responsável pelos planos de emergência e gestão
                                de riscos onde atua. Desenvolva na prática as atividades do
                                dia a dia do Bombeiro Civil.
                            </p>

                            <a href={matricula} target="_blank" rel="noreferrer" className="w-full sm:w-auto inline-flex items-center justify-center gap-3 bg-[#40c351] hover:bg-[#34a843] text-white font-bold text-base sm:text-lg px-6 py-3.5 rounded-xl shadow-sm transition">
                                <svg className="w-6 h-6 shrink-0" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                                    <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91C2.13 13.66 2.59 15.36 3.45 16.86L2.05 22L7.3 20.62C8.75 21.41 10.38 21.83 12.04 21.83C17.5 21.83 21.95 17.38 21.95 11.92C21.95 9.27 20.92 6.78 19.05 4.91C17.18 3.03 14.69 2 12.04 2M12.05 3.67C14.25 3.67 16.31 4.53 17.87 6.09C19.42 7.65 20.28 9.72 20.28 11.92C20.28 16.46 16.58 20.15 12.04 20.15C10.56 20.15 9.11 19.76 7.85 19L7.55 18.83L4.43 19.65L5.26 16.61L5.06 16.29C4.24 15 3.8 13.47 3.8 11.91C3.81 7.37 7.5 3.67 12.05 3.67M8.53 7.33C8.37 7.33 8.1 7.39 7.87 7.64C7.65 7.89 7 8.5 7 9.71C7 10.93 7.89 12.1 8 12.27C8.14 12.44 9.76 14.94 12.25 16C12.84 16.27 13.3 16.42 13.66 16.53C14.25 16.72 14.79 16.69 15.22 16.63C15.7 16.56 16.68 16.03 16.89 15.45C17.1 14.87 17.1 14.38 17.04 14.27C16.97 14.17 16.81 14.11 16.56 14C16.31 13.86 15.09 13.26 14.87 13.18C14.64 13.1 14.5 13.06 14.31 13.3C14.15 13.55 13.67 14.11 13.53 14.27C13.38 14.44 13.24 14.46 13 14.34C12.74 14.21 11.94 13.95 11 13.11C10.26 12.45 9.77 11.64 9.62 11.39C9.5 11.15 9.61 11 9.73 10.89C9.84 10.78 10 10.6 10.1 10.45C10.23 10.31 10.27 10.2 10.35 10.04C10.43 9.87 10.39 9.73 10.33 9.61C10.27 9.5 9.77 8.26 9.56 7.77C9.36 7.29 9.16 7.35 9 7.34C8.86 7.34 8.7 7.33 8.53 7.33Z" />
                                </svg>
                                <span>Matricule-se pelo WhatsApp</span>
                            </a>

                            {perguntas?.length > 0 && (
                                <div className="mt-8">
                                    <Perguntas items={perguntas} />
                                </div>
                            )}
                        </div>

                        <div className="relative flex justify-center items-center h-72 sm:h-96 overflow-hidden">
                            {fotos.map((foto, index) => {
                                const ativa = index === fotoAtiva;
                                const esquerda = index === (fotoAtiva + fotos.length - 1) % fotos.length;

                                const posicao = ativa ? "z-20 w-48 sm:w-64 rotate-0 opacity-100 shadow-xl border-4 border-white" : esquerda ? "z-10 w-36 sm:w-48 -translate-x-14 sm:-translate-x-24 -rotate-6 opacity-70 hover:opacity-95 shadow-md" : "z-10 w-36 sm:w-48 translate-x-14 sm:translate-x-24 rotate-6 opacity-70 hover:opacity-95 shadow-md";

                                return (
                                    <img key={foto.src} loading="lazy" src={foto.src} alt={foto.alt} onClick={() => setFotoAtiva(ativa ? (index + 1) % fotos.length : index)} className={`absolute aspect-3/4 rounded-2xl object-cover cursor-pointer transition-all duration-300 ${posicao}`} />
                                );
                            })}
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}