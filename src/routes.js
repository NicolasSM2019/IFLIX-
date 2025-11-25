import { Routes, Route } from "react-router-dom";
import ProfilesPage from "./pages/ProfilesPage";
import PerfilPage from "./pages/PerfilPage";
import FilmePage from "./pages/FilmePage";
import CatalogoPage from "./pages/CatalogoPage";
import HomePage from "./pages/HomePage";
import LoginPage from "./pages/LoginPage";
import TrendsPage from "./pages/TrendsPage";
import RegistroPage from "./pages/RegistroPage";
import PoliticaPage from "./pages/PoliticaPage";
import ProtectedRoute from "./ProtectedRoute";
import FilmeComentarioPage from "./pages/FilmeComentarioPage";
import IndexPageProfessor from "./pages/IndexPageProfessor";
import SobrePage from "./pages/SobrePage";
import UsuarioPage from "./pages/UsuarioPage";
import Contato from "./pages/ContatoPage"
import NotFound from "./pages/NotFound";
import TodosComentariosPage from "./pages/TodosComentarios";

function MainRoutes() {
  return (
    <Routes>
      <Route path="/" element={<IndexPageProfessor />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/registro" element={<RegistroPage />} />

      <Route element={<ProtectedRoute />}>
        <Route path="/SelecaoPerfil" element={<ProfilesPage />} />
        <Route path="/profiles" element={<ProfilesPage />} />
        <Route path="/perfil" element={<PerfilPage />} />
        <Route path="/home" element={<HomePage />} />
        <Route path="/filme" element={<FilmePage />} />
        <Route path="/filme/:tipo/:id" element={<FilmePage />} />
        <Route path="/trends" element={<TrendsPage />} />
        <Route path="/catalogo" element={<CatalogoPage />} />
        <Route path="/catalogo/:tipo" element={<CatalogoPage />} />
        <Route path="/:tipo/:id/comentarios" element={<FilmeComentarioPage />} />
          <Route path="/comunidade" element={<TodosComentariosPage />} />
        
         <Route path="/usuario/:id" element={<UsuarioPage />} />

      </Route>

      <Route path="/privacidade" element={<PoliticaPage />} />
      <Route path="/sobre" element={<SobrePage />} />
      <Route path="/contato" element={<Contato />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}

export default MainRoutes;
