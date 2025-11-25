import "./NavBar.css"
import { Link, useNavigate } from 'react-router-dom'; 
import { signOut } from "firebase/auth"; 
import { auth } from '../firebase'; 
import { useAuth } from '../context/AuthContext';
import Logo from "./Logo";

import { useEffect } from "react";

function NavBar() {

  const { currentUser } = useAuth(); 
  const navigate = useNavigate();

  const userDisplayName = currentUser?.displayName || currentUser?.email;
  const userAvatar = currentUser?.photoURL || 'https://i.pinimg.com/564x/b2/a0/29/b2a029a6c2757e9d3a09265e3d07d49d.jpg';

  const handleLogout = async () => {
      try {
          await signOut(auth); 
          navigate('/');
      } catch (error) {
          console.error("Erro ao fazer logout:", error);
          alert("Não foi possível sair. Tente novamente.");
      }
  };

  useEffect(() => {
   
  },[]);

  return (

      <div className="nav-bar-pai">

          <div className="nav-bar-link">
              <Link to="/profiles"  className="link logo-navbar" >
                  <Logo tamanho="pequena"/> 
              </Link>                

              <Link to="/home"  className="link"  >
                  <span>Início</span>
              </Link>

              <Link to="/catalogo/series" className="link">
                  <span >Séries</span>
              </Link>

              <Link to="/catalogo/filmes" className="link">
                  <span >Filmes</span>
              </Link>

              <Link to="/catalogo/bombando" className="link">
                  <span >Bombando</span>
              </Link>
              <Link to="/catalogo/minhalista" className="link">
                  <span >Minha lista</span>
              </Link>

              <Link to='/trends' className="link">
                  <span >Tendências</span>
              </Link>
          </div>

          <div className="nav-bar-conta">
                <Link to="/perfil">
                  <img 
                    src={userAvatar} 
                    className="foto-conta" 
                    alt={`Foto de perfil de ${userDisplayName}`}
                  />
                </Link>
                <Link to="/perfil" className="linkconta">
                    <span>{userDisplayName}</span>
                </Link>
  
                {currentUser && (
                    <button onClick={handleLogout} className="btn-logout">
                        Sair
                    </button>
                )}
          </div>

      </div>
  )
}

export default NavBar;