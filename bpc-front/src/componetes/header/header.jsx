import { useState } from "react";
import Navegacao from "./navegacao/navegacao";

import { localizacoes, rede, matricula } from "../../config/dados.js";

export default function Header() {
    const [localAtual, setLocalAtual] = useState(0)
    const [mostrarTodos, setMostrarTodos] = useState(false)

    return (
        <>
            <header className="absolute z-8 h-max top-0 w-full bg-white">
                <div className="w-full bg-white border-b border-white">
                    <div className="max-w-7xl mx-auto p-4 md:px-10 flex justify-between items-center">
                        <div className="flex items-center flex-1 basis-0 justify-start">
                            <div className="w-full max-w-max md:max-w-40">
                                <button onClick={() => setMostrarTodos(!mostrarTodos)} className="bg-white border border-gray-200 p-1.5 md:px-3 rounded-lg md:rounded-md flex w-full items-center justify-between" >
                                    <img className="h-5 w-5 shrink-0" src="https://img.icons8.com/fluency/48/location--v2.png" alt="" />

                                    <div className="hidden md:flex flex-1 items-center justify-center overflow-hidden ml-2">
                                        <span className="text-[15px] font-bold truncate text-gray-800">Localidades</span>
                                    </div>
                                </button>
                            </div>

                            {mostrarTodos && (
                                <div className="fixed inset-0 z-30 flex items-end md:items-center justify-center p-0 md:p-4 bg-black/60 backdrop-blur-xs" onClick={() => setMostrarTodos(false)}>
                                    <div className="flex flex-col w-full sm:max-w-sm max-h-[90vh] sm:max-h-[85vh] bg-white rounded-t-3xl md:rounded-xl overflow-hidden" onClick={(e) => e.stopPropagation()}>
                                        <div className="p-5 border-b border-gray-200 shrink-0 flex justify-between items-center">
                                            <div>
                                                <h3 className="text-lg font-bold text-gray-800 leading-none">Localidade do Polo</h3>
                                                <p className="text-xs text-gray-500 mt-1.5">Google Maps</p>
                                            </div>

                                            <button onClick={() => setMostrarTodos(false)} className="p-2 text-gray-400 bg-gray-50 rounded-full" aria-label="Fechar">
                                                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                                </svg>
                                            </button>
                                        </div>

                                        <div className="overflow-y-auto p-5 pb-8 sm:p-5 flex-1">
                                            <div className="flex flex-col gap-2.5 sm:gap-2">
                                                {localizacoes.map((local, index) => (
                                                    <a key={index} href={local.local} target="_blank" rel="noreferrer" title={`Polo ${local.nome}`} className="flex items-center justify-between p-3.5 sm:p-3 bg-gray-50 hover:bg-red-50 active:bg-red-100 rounded-xl min-w-0 transition-colors">
                                                        <span className="truncate font-bold text-gray-700 mr-3 block">{local.nome}</span>
                                                        <span className="text-xs font-bold text-red-500 shrink-0 whitespace-nowrap">Abrir →</span>
                                                    </a>
                                                ))}
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            )}
                        </div>

                        <div className="flex flex-none justify-center">
                            <h1 className="flex flex-row items-center gap-1 ">
                                <img className="h-10 w-10" src="/favicon.ico" alt="Logo" />
                                <span className="font-black tracking-tighter text-4xl text-[#bc2c2d]">BPC</span>
                            </h1>
                        </div>

                        <div className="flex items-center flex-1 basis-0 justify-end gap-2 md:gap-4">
                            <div className="hidden min-[600px]:flex items-center gap-2">
                                {rede.map((social, index) => (
                                    <a title={social.nome} target="_blank" rel="noreferrer" key={index} href={social.url}>
                                        <img className="h-9 w-9 object-contain" src={social.icon} alt={social.nome} />
                                    </a>
                                ))}
                            </div>

                            <div className="flex items-center md:border-l border-gray-200 pl-2 md:pl-4 gap-2">
                                <a title="Matricule-se pelo whatsapp" target="_blank" rel="noreferrer" href={matricula} >
                                    <img className="h-8 w-8" src="https://img.icons8.com/color/48/whatsapp--v1.png" alt="Whastapp" />
                                </a>
                            </div>
                        </div>
                    </div>
                </div>

                <Navegacao />
            </header>

            <div className="h-32" />
        </>
    )
}