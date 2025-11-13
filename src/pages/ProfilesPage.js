import "./ProfilesPage.css";
import { useNavigate, useLocation } from "react-router-dom";
import SelecaoPerfil from "../Components/SelecaoPerfil";
import { useEffect, useState } from "react";
import Rodape from "../Components/Rodape";
import CriarPerfil from "./CriarPerfilPage";
import usuarioRepository from "../Repositories/UsuarioRepository";

function ProfilesPage() {
  const [profiles, setProfiles] = useState([]);
  const [alertMessage, setAlertMessage] = useState(null);

  const currentUser = { uid: "usuario-demo", displayName: "Usuário Demo" };
  const navigate = useNavigate();
  const location = useLocation();

  const notifyNewPefil = (novoPerfil) => {
    setProfiles((prev) => [...prev, novoPerfil]);
  };

  const handleDeletePerfil = (perfil) => {
    usuarioRepository.removePerfil(perfil.id);
    setProfiles((prev) => prev.filter((p) => p.id !== perfil.id));
  };

  useEffect(() => {
    if (location.state?.message) {
      setAlertMessage({
        message: location.state.message,
        type: location.state.type,
      });
      navigate(location.pathname, { replace: true, state: {} });
    }
  }, [location.state, location.pathname, navigate]);

  useEffect(() => {
    const resultPerfis = usuarioRepository.getPerfisByUser(currentUser.uid);

    if (resultPerfis.length === 0) {
      usuarioRepository.addPerfil(currentUser, currentUser.displayName);
      usuarioRepository.addPerfil(currentUser, `${currentUser.displayName} do Gera`);
    }

    const perfisAtualizados = usuarioRepository.getPerfisByUser(currentUser.uid);
    setProfiles(perfisAtualizados);
  }, []);

  return (
    <div className="profiles-container">
      {alertMessage && (
        <div className={`alert-message ${alertMessage.type}`}>
          <p>{alertMessage.message}</p>
        </div>
      )}

      <SelecaoPerfil listaDePerfis={profiles} onDeletePerfil={handleDeletePerfil} />
      <CriarPerfil notifyParent={notifyNewPefil} />
      <Rodape />
    </div>
  );
}

export default ProfilesPage;
