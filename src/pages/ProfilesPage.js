import "./ProfilesPage.css";
import { useNavigate, useLocation } from "react-router-dom";
import SelecaoPerfil from "../Components/SelecaoPerfil";
import { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";

function ProfilePage () {
  const { currentUser } = useAuth();
  
  const [perfis, setPerfis] = useState([]); 

  const navigate = useNavigate();
  const location = useLocation();
  const [alertMessage, setAlertMessage] = useState(null);

  useEffect(() => {
        if (location.state?.message) {
            setAlertMessage({
                message: location.state.message,
                type: location.state.type 
            });
            navigate(location.pathname, { replace: true, state: {} });
        }
  }, [location.state, location.pathname, navigate]);

  useEffect(() => {
    if (currentUser) {
      const nomeDoPerfil = currentUser.displayName || currentUser.email;

      const perfilVirtual = {
        id: currentUser.uid, 
        nome: nomeDoPerfil,   
        email: currentUser.email,
        imagemUrl: currentUser.photoURL || null 
      };
      
      setPerfis([perfilVirtual]); 
      
      console.log("Perfil virtual criado a partir do currentUser:", perfilVirtual);

    } else {
      setPerfis([]);
      console.log("Usuário não logado, nenhum perfil para mostrar.");
    }
  }, [currentUser]); 

  return(
   <div className="profiles-container">

      {alertMessage && (
          <div className={`alert-message ${alertMessage.type}`}>
              <p>{alertMessage.message}</p>
          </div>
      )}
      
      <SelecaoPerfil listaDePerfis={perfis} /> 
    </div>
  )
};

export default ProfilePage;