import "./NavBar.css"

import { Link, useNavigate } from 'react-router-dom'; // Importe useNavigate
import { signOut } from "firebase/auth"; // Importe a função signOut
import { auth } from '../firebase'; // Importe a instância de auth
import { useAuth } from '../context/AuthContext';

import logo from "../Imagens/netflix.png"
import { useEffect } from "react";

function NavBar() {

  const { currentUser } = useAuth(); 
  const navigate = useNavigate();

  const userDisplayName = currentUser?.displayName || currentUser?.email;
  const userAvatar = currentUser?.photoURL || 'https://i.pinimg.com/564x/b2/a0/29/b2a029a6c2757e9d3a09265e3d07d49d.jpg';

  const handleLogout = async () => {
      try {
          await signOut(auth); // Chama a função de desautenticação do Firebase
          // Redireciona para a página de login após o logout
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
              <Link to="/profiles"  className="link">
                  <img src={logo} className="imagem" alt="logo"></img>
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
              {/* <Link to="/perfil">
                <img src={usuario?.avatarImage} className="foto-conta" alt="foto-conta"></img>
              </Link>
              <Link to="/perfil" className="linkconta">
                  <span >{usuario?.apelidoName}</span>
              </Link> */}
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