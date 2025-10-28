import "./ProfilesPage.css";
import { useNavigate, useLocation } from "react-router-dom";
import SelecaoPerfil from "../Components/SelecaoPerfil";
import { usuarios }  from "../Services/UsuarioMock";
import { useEffect, useState } from "react";

function ProfilePage () {
  const usuarioLimitador = [...usuarios].sort(() => Math.random() - 0.5).slice(0,4);

  const navigate = useNavigate();
  const location = useLocation();
  const [alertMessage, setAlertMessage] = useState(null);

  useEffect(() => {
        if (location.state?.message) {
            setAlertMessage({
                message: location.state.message,
                type: location.state.type 
            });
            // Limpar o estado para a mensagem não reaparecer
            navigate(location.pathname, { replace: true, state: {} });
        }
    }, [location.state, location.pathname, navigate]);

  return(
   <div className="profiles-container">

      {alertMessage && (
          <div className={`alert-message ${alertMessage.type}`}>
              <p>{alertMessage.message}</p>
          </div>
      )}
      
      <SelecaoPerfil listaDeUsuarios={usuarioLimitador} /> 
    </div>
  )
};

   

export default ProfilePage;