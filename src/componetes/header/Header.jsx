import { Link } from "react-router-dom";
import { localizacoes, rede, rotas } from "../../config/dados.js";

export default function Header() {
    return (
        <header className="w-full bg-white">
            <div className="max-w-7xl mx-auto px-4 py-3.5 sm:px-8 sm:py-5 flex justify-between sm:grid sm:grid-cols-3 items-center">
                <details className="relative justify-self-start">
                    <summary className="list-none [&::-webkit-details-marker]:hidden flex items-center gap-2 px-2.5 py-1.5 sm:px-3 text-xs sm:text-sm font-semibold text-gray-700 border border-gray-200 rounded-lg hover:bg-gray-50 transition cursor-pointer">
                        <svg className="w-4 h-4 text-[#bc2c2d] shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} >
                            <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                            <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                        </svg>
                        <span>Localidades</span>
                    </summary>

                    <div className="absolute left-0 mt-2 w-60 bg-white border border-gray-300 rounded-xl p-1.5 z-40 flex flex-col gap-1">
                        {localizacoes.map((local, index) => (
                            <a key={index} href={local.local} target="_blank" rel="noreferrer" className="flex items-center justify-between px-3 py-2 rounded-lg hover:bg-red-50 text-xs sm:text-sm font-medium text-gray-700 transition" >
                                <span className="truncate pr-2">{local.nome}</span>
                                <span className="text-xs font-semibold text-[#bc2c2d] shrink-0">
                                    Maps ↗
                                </span>
                            </a>
                        ))}
                    </div>
                </details>

                <div className="justify-self-center flex items-center gap-1.5">
                    <img className="h-7 w-7 sm:h-8 sm:w-8" src="/favicon.ico" alt="Logo BPC" />

                    <span className="font-black tracking-tight text-2xl sm:text-3xl text-[#bc2c2d]">
                        BPC
                    </span>
                </div>

                <div className="hidden sm:flex justify-self-end items-center gap-3">
                    {rede.map((social, index) => (
                        <a key={index} href={social.url} title={social.nome} target="_blank" rel="noreferrer" className="hover:opacity-75 transition" >
                            <img className="h-7 w-7 object-contain" src={social.icon} alt={social.nome} />
                        </a>
                    ))}
                </div>
            </div>

            <nav className="sticky top-0 z-20 w-full bg-[#86221d] shadow-md">
                <div className="max-w-7xl mx-auto h-14 flex items-center justify-between md:justify-center px-4 sm:px-8">
                    <div className="flex items-center gap-6 lg:gap-8">
                        {rotas.map((link, index) => (
                            <Link key={index} to={link.to} className="text-white hover:text-white/80 uppercase font-bold text-sm lg:text-base whitespace-nowrap transition">
                                {link.name}
                            </Link>
                        ))}
                    </div>
                </div>
            </nav>
        </header>
    );
}