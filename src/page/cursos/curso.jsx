import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import dados from "../../config/cursos.json";

const cursos = dados || [];

const formatarMoeda = (valor) =>
    Number(valor || 0).toLocaleString("pt-BR", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
    });

export default function Curso() {
    const [busca, setBusca] = useState("");
    const [visiveis, setVisiveis] = useState(9);

    useEffect(() => {
        document.title = "BPC - Cursos";
    }, []);

    const cursosFiltrados = cursos.filter((curso) =>
        curso.nome?.toLowerCase().includes(busca.toLowerCase())
    );

    const cursosExibidos = cursosFiltrados.slice(0, visiveis);

    return (
        <section className="w-full py-8 sm:py-12">
            <div className="max-w-7xl mx-auto px-4 sm:px-8">
                <div className="flex flex-col items-center text-center gap-2 mb-8 sm:mb-10">
                    <h2 className="text-2xl sm:text-3xl uppercase font-black tracking-tight text-gray-800">
                        Cursos Disponíveis
                    </h2>

                    <div className="h-1 w-16 bg-[#bc2c2d] rounded-full" />

                    <p className="text-sm sm:text-base font-medium text-[#bc2c2d]">
                        Curso Profissionalizante em Bombeiro Civil
                    </p>

                    <div className="mt-4 w-full max-w-md">
                        <input id="buscar-curso" name="busca" type="search" placeholder="Buscar curso..." value={busca} onChange={(e) => setBusca(e.target.value)} className="w-full px-4 py-2.5 text-sm bg-white border border-gray-200 rounded-xl outline-none focus:border-[#bc2c2d] transition" />
                    </div>
                </div>

                {cursosExibidos.length > 0 ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
                        {cursosExibidos.map((curso, index) => {
                            const preco = Number(curso.preco || 0);

                            return (
                                <Link key={curso.slug || index} to={`/cursos/${curso.slug}`} onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} className="group bg-white border border-gray-200 rounded-2xl overflow-hidden hover:border-[#bc2c2d]/40 hover:shadow-md transition flex flex-col" >
                                    {curso.imagem && (
                                        <div className="w-full h-48 p-3 bg-gray-50 border-b border-gray-100 flex items-center justify-center">
                                            <img loading={index < 6 ? "eager" : "lazy"} src={curso.imagem} alt={curso.nome} className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-300" />
                                        </div>
                                    )}

                                    <div className="flex-1 flex flex-col justify-between gap-3 p-4">
                                        <div>
                                            <h3 className="font-bold text-gray-800 group-hover:text-[#bc2c2d] transition line-clamp-2">
                                                {curso.nome}
                                            </h3>
                                            <p className="text-xs text-amber-500 mt-1">★★★★★</p>
                                        </div>

                                        <div className="pt-2 border-t border-gray-100">
                                            <span className="block font-black text-xl text-gray-900">
                                                R$ {formatarMoeda(preco)}
                                            </span>
                                            <span className="text-xs text-gray-500">
                                                12x R$ {formatarMoeda(preco / 12)} sem juros
                                            </span>
                                        </div>
                                    </div>
                                </Link>
                            );
                        })}
                    </div>
                ) : (
                    <p className="text-center text-sm text-gray-500 py-12">
                        Nenhum curso encontrado para "{busca}".
                    </p>
                )}

                {cursosFiltrados.length > visiveis && (
                    <div className="mt-8 flex justify-center">
                        <button onClick={() => setVisiveis((prev) => prev + 6)} className="px-7 py-3 bg-[#bc2c2d] hover:bg-[#9e2425] text-white text-sm font-bold uppercase tracking-wide rounded-xl transition cursor-pointer" >
                            Mostrar mais cursos
                        </button>
                    </div>
                )}
            </div>
        </section>
    );
}