import "./ProfilesPage.css";
import { useNavigate, useLocation } from "react-router-dom";
import SelecaoPerfil from "../Components/SelecaoPerfil";
import { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";
import Rodape from "../Components/Rodape";
import CriarPerfil from "./CriarPerfilPage";
import usuarioRepository from "../Repositories/UsuarioRepository";

function ProfilesPage() {
  const { currentUser } = useAuth();

  const [alertMessage, setAlertMessage] = useState(null);
  const navigate = useNavigate();
  const location = useLocation();

  const [profiles, setProfiles]= useState([]);

  const notifyNewPefil = async (novoPerfil) => {
    
    setProfiles([...profiles, novoPerfil]);

  }

  const handleDeletePerfil = async (perfil) => {
    await usuarioRepository.removePerfil(perfil.id);
    setProfiles(prev => prev.filter(p => p.id !== perfil.id));
  }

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

    const loadProfiles = async () => {
      if (currentUser) {
        
        let resultPerfis = await usuarioRepository.getPerfisByUser(currentUser);
        
        if(resultPerfis.length  == 0) {
          await usuarioRepository.addPerfil(currentUser, currentUser.displayName);

          await usuarioRepository.addPerfil(currentUser, currentUser.displayName + ' do Gera');

          resultPerfis = await usuarioRepository.getPerfisByUser(currentUser);

        }
        console.log(resultPerfis);
        setProfiles(resultPerfis);
  
      }
    }

    loadProfiles();
    
  }, [currentUser]);

  return (
    <div className="profiles-container">
      {alertMessage && (
        <div className={`alert-message ${alertMessage.type}`}>
          <p>{alertMessage.message}</p>
        </div>
      )}

      <SelecaoPerfil listaDePerfis={profiles} onDeletePerfil={handleDeletePerfil} />
      <CriarPerfil notifyParent={notifyNewPefil}/>
      <Rodape />
    </div>
  );
}

export default ProfilesPage;