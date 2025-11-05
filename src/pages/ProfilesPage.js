import "./ProfilesPage.css";
import { useNavigate, useLocation } from "react-router-dom";
import SelecaoPerfil from "../Components/SelecaoPerfil";
import { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";
import Rodape from "../Components/Rodape";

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

      const nomePrincipal = currentUser.displayName || currentUser.email;
      const perfilPrincipal = {
        id: currentUser.uid, 
        nome: nomePrincipal,
        email: currentUser.email,
        imagemUrl: currentUser.photoURL || null 
      };

      const perfilKids = {
        id: "perfil-kids",
        nome: "Kids",
        imagemUrl: null 
      };

      const perfilVisitante = {
        id: "perfil-visitante",
        nome: "Visitante",
        imagemUrl: null
      };
            const perfilVisitante2 = {
        id: "perfil-visitante2",
        nome: "Visitante 2",
        imagemUrl: null 
      };

      
      const listaDePerfisCompleta = [
          perfilPrincipal, 
          perfilKids, 
          perfilVisitante,
          perfilVisitante2
      ];
      
      setPerfis(listaDePerfisCompleta); 
      
      console.log("Perfis fakes criados:", listaDePerfisCompleta);

    } else {
    
      setPerfis([]);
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

       <Rodape />
    </div>
  )
};

export default ProfilePage;