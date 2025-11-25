// src/ProfilesPage.js
import "./ProfilesPage.css";
import { useNavigate, useLocation } from "react-router-dom";
import SelecaoPerfil from "../Components/SelecaoPerfil";
import { useEffect, useState } from "react";
import Rodape from "../Components/Rodape";
import CriarPerfil from "./CriarPerfilPage";
import usuarioRepository from "../Repositories/UsuarioRepository";
import { useAuth } from "../context/AuthContext";
import LoadingScreen from '../Components/LoadingScreen'; 

function ProfilesPage() {
  const [profiles, setProfiles] = useState([]);
  const [alertMessage, setAlertMessage] = useState(null);
  const [isLoading, setIsLoading] = useState(true); 

  const { currentUser } = useAuth();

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
    const loadPerfis = async () => {
        setIsLoading(true); 

      if(currentUser) {
        const resultPerfis = await usuarioRepository.getPerfisByUser(currentUser);

        if (resultPerfis.length === 0) {
          await usuarioRepository.addPerfil(currentUser, currentUser.displayName);
        }
        
        setProfiles(resultPerfis);
      }

        
        const timer = setTimeout(() => {
            setIsLoading(false); 
        }, 800); 

        return () => clearTimeout(timer); 
    }

    loadPerfis();
   
  }, [currentUser]);

  return (
    <>
      {isLoading && <LoadingScreen />} 
      <div className={`profiles-container ${isLoading ? 'hidden' : ''}`}> 
        {alertMessage && (
            <div className={`alert-message ${alertMessage.type}`}>
                <p>{alertMessage.message}</p>
            </div>
        )}

        <SelecaoPerfil listaDePerfis={profiles} onDeletePerfil={handleDeletePerfil} />
        <CriarPerfil notifyParent={notifyNewPefil} />
        <Rodape />
      </div>
    </>
  );
}

export default ProfilesPage;