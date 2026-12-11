import { useParams, Navigate, Link } from "react-router-dom";
import { useEffect, useState } from "react";
import dados from "../../config/cursos.json";
import { matricula } from "../../config/dados";

const formatarMoeda = (valor) =>
    Number(valor || 0).toLocaleString("pt-BR", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
    });

export default function Curso() {
    const { slug } = useParams();
    const [copiado, setCopiado] = useState(false);

    const curso = dados?.find((c) => c.slug === slug);

    useEffect(() => {
        if (curso) {
            document.title = `BPC - ${curso.nome}`;
        }
    }, [curso]);

    if (!curso) return <Navigate to="/404" replace />;

    const temPromocao = Boolean(curso.promocao?.ativa);
    const precoOriginal = Number(curso.preco || 0);
    const precoFinal = temPromocao ? Number(curso.promocao.valor || 0) : precoOriginal;
    const descontoPercentual = temPromocao && precoOriginal > 0 ? Math.round(100 - (precoFinal * 100) / precoOriginal) : 0;

    const compartilhar = async () => {
        if (navigator.share) {
            try {
                await navigator.share({
                    title: curso.nome,
                    url: window.location.href,
                });
            } catch {
                console.log("FECHOU")
            }
            return;
        }

        await navigator.clipboard.writeText(window.location.href);
        setCopiado(true);
        setTimeout(() => setCopiado(false), 2500);
    };

    return (
        <section className="w-full py-8 sm:py-12">
            <div className="max-w-5xl mx-auto px-4 sm:px-8">
                <Link to="/cursos" className="inline-flex items-center gap-1.5 text-sm font-semibold text-gray-500 hover:text-[#bc2c2d] mb-6 transition" >
                    ← Voltar para cursos
                </Link>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12 items-start">
                    <div>
                        <div className="flex items-center gap-1.5 text-sm text-amber-500">
                            <span>★★★★★</span>
                            <span className="text-xs text-gray-400">(5.0)</span>
                        </div>

                        <h1 className="text-2xl sm:text-3xl lg:text-4xl font-black tracking-tight text-gray-900 mt-2 leading-tight">
                            {curso.nome}
                        </h1>

                        <div className="h-1 w-16 bg-[#bc2c2d] rounded-full my-4" />

                        <p className="text-base text-gray-600 leading-relaxed whitespace-pre-line">
                            {curso.sobre}
                        </p>
                    </div>

                    <div className="bg-white border border-gray-200 rounded-2xl p-5 sm:p-6 shadow-xs">
                        {curso.imagem && (
                            <div className="w-full h-52 sm:h-64 p-4 mb-5 bg-gray-50 border border-gray-100 rounded-xl flex items-center justify-center">
                                <img src={curso.imagem} alt={curso.nome} className="w-full h-full object-contain" />
                            </div>
                        )}

                        {temPromocao && descontoPercentual > 0 && (
                            <div className="flex items-center gap-2 mb-1">
                                <span className="text-sm text-gray-400 line-through">
                                    R$ {formatarMoeda(precoOriginal)}
                                </span>
                                <span className="text-xs font-bold bg-red-50 text-[#bc2c2d] px-2.5 py-0.5 rounded-full">
                                    -{descontoPercentual}% OFF
                                </span>
                            </div>
                        )}

                        <p className="text-3xl font-black text-gray-900">
                            R$ {formatarMoeda(precoFinal)}
                        </p>
                        <p className="text-sm text-gray-500 mt-0.5">
                            ou 12x de{" "}
                            <strong className="text-gray-700">
                                R$ {formatarMoeda(precoFinal / 12)}
                            </strong>{" "}
                            sem juros
                        </p>

                        <div className="mt-6 flex flex-col gap-3">
                            <a href={matricula} target="_blank" rel="noopener noreferrer" className="w-full inline-flex items-center justify-center gap-2.5 bg-[#40c351] hover:bg-[#34a843] text-white font-bold text-base px-5 py-3.5 rounded-xl transition">
                                <svg className="w-5 h-5 shrink-0" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                                    <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91C2.13 13.66 2.59 15.36 3.45 16.86L2.05 22L7.3 20.62C8.75 21.41 10.38 21.83 12.04 21.83C17.5 21.83 21.95 17.38 21.95 11.92C21.95 9.27 20.92 6.78 19.05 4.91C17.18 3.03 14.69 2 12.04 2M12.05 3.67C14.25 3.67 16.31 4.53 17.87 6.09C19.42 7.65 20.28 9.72 20.28 11.92C20.28 16.46 16.58 20.15 12.04 20.15C10.56 20.15 9.11 19.76 7.85 19L7.55 18.83L4.43 19.65L5.26 16.61L5.06 16.29C4.24 15 3.8 13.47 3.8 11.91C3.81 7.37 7.5 3.67 12.05 3.67M8.53 7.33C8.37 7.33 8.1 7.39 7.87 7.64C7.65 7.89 7 8.5 7 9.71C7 10.93 7.89 12.1 8 12.27C8.14 12.44 9.76 14.94 12.25 16C12.84 16.27 13.3 16.42 13.66 16.53C14.25 16.72 14.79 16.69 15.22 16.63C15.7 16.56 16.68 16.03 16.89 15.45C17.1 14.87 17.1 14.38 17.04 14.27C16.97 14.17 16.81 14.11 16.56 14C16.31 13.86 15.09 13.26 14.87 13.18C14.64 13.1 14.5 13.06 14.31 13.3C14.15 13.55 13.67 14.11 13.53 14.27C13.38 14.44 13.24 14.46 13 14.34C12.74 14.21 11.94 13.95 11 13.11C10.26 12.45 9.77 11.64 9.62 11.39C9.5 11.15 9.61 11 9.73 10.89C9.84 10.78 10 10.6 10.1 10.45C10.23 10.31 10.27 10.2 10.35 10.04C10.43 9.87 10.39 9.73 10.33 9.61C10.27 9.5 9.77 8.26 9.56 7.77C9.36 7.29 9.16 7.35 9 7.34C8.86 7.34 8.7 7.33 8.53 7.33Z" />
                                </svg>
                                <span>Comprar pelo WhatsApp</span>
                            </a>

                            <button onClick={compartilhar} className="w-full inline-flex items-center justify-center gap-2 border border-gray-200 hover:bg-gray-50 text-gray-700 font-semibold text-sm px-5 py-3 rounded-xl transition cursor-pointer" >
                                <svg className="w-4 h-4 text-gray-500 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} >
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
                                </svg>
                                <span>{copiado ? "Link copiado!" : "Compartilhar curso"}</span>
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}