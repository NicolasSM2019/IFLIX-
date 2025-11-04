import "./ProfilesPage.css";
import { useNavigate, useLocation } from "react-router-dom";
import SelecaoPerfil from "../Components/SelecaoPerfil";
import { usuarios }  from "../Services/UsuarioMock";
import { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";
import usuarioRepository from "../Repositories/UsuarioRepository";
import Rodape from '../Components/Rodape';

function ProfilePage () {
  const { currentUser } = useAuth  ();

  const perfis = [...usuarios].sort(() => Math.random() - 0.5).slice(0,4);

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
    const loadPerfis = async () => {
      const perfisList = await usuarioRepository.getPerfisByUser(currentUser);
      console.log(perfisList);
    }


    loadPerfis();
    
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