import { Routes, Route } from "react-router-dom";
import Layout from "./layout/Layout";
import Principal from "./page/principal/principal";
import Erro from "./page/erro/erro";
import Cursos from "./page/cursos/curso";
import CursoDetalhe from "./page/curso/curso";

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Principal />} />
        <Route path="/cursos" element={<Cursos />} />
        <Route path="/cursos/:slug" element={<CursoDetalhe />} />
      </Route>
      <Route path="*" element={<Erro />} />
    </Routes>
  );
}