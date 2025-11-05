import { Routes, Route, Router } from "react-router-dom";
import ProfilesPage from "./pages/ProfilesPage";
import PerfilPage from './pages/PerfilPage';
import FilmePage from "./pages/FilmePage"; 
import CatalogoPage from "./pages/CatalogoPage"; 
import HomePage from "./pages/HomePage";
import LoginPage from "./pages/LoginPage";
import TrendsPage from "./pages/TrendsPage";
import RegistroPage from "./pages/RegistroPage";
import  PoliticaPage from "./pages/PoliticaPage"

import NaoEncontrado from "./pages/NotFound";

import ProtectedRoute from "./ProtectedRoute"
import Rodape from "./Components/Rodape";
import FilmeComentarioPage from "./pages/FilmeComentarioPage";
import IndexPageProfessor from "./pages/IndexPageProfessor";


function MainRoutes() {
    return (
        <Routes>
            <Route path="/" element={<LoginPage />} />
            
            <Route path="/index" element={<IndexPageProfessor />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/registro" element={<RegistroPage />} />

            <Route element={<ProtectedRoute />}>
              <Route path="/SelecaoPerfil" element={<ProfilesPage />} />
              <Route path="/profiles" element={<ProfilesPage />} />
              <Route path="/perfil" element={<PerfilPage />} />
              
              <Route path="/home" element={<HomePage />} />
              <Route path="/filme" element={<FilmePage />} />
              <Route path="/filme/:tipo/:id" element={<FilmePage />} />
              <Route path="/trends"  element={<TrendsPage />} />

              <Route path="/privacidade"  element={<PoliticaPage />} />
              
              <Route path="/catalogo" element={<CatalogoPage />} />
              <Route path="/catalogo/:tipo" element={<CatalogoPage />} />
            </Route>
            <Route path="/privacidade"  element={<PoliticaPage />} />

            <Route path="/NaoEncontrado" element={<NaoEncontrado />} />
            
            <Route path="/catalogo" element={<CatalogoPage />} />
            <Route path="/catalogo/:tipo" element={<CatalogoPage />} />

          
            <Route path="/:tipo/:id/comentarios" element={<FilmeComentarioPage />} />

      


            <Route path="*" element={<div>404 - Conteúdo não encontrado</div>} />
        </Routes>
    );
}

export default MainRoutes;
