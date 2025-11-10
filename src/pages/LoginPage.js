import "./LoginPage.css";
import { useEffect, useState } from "react";
import { FaUser, FaLock } from "react-icons/fa";
import { FcGoogle } from "react-icons/fc";

import { Link, useNavigate, useLocation } from "react-router-dom";

import { auth } from "../firebase";
import { GoogleAuthProvider, signInWithPopup } from "firebase/auth";
import { signInWithEmailAndPassword } from "firebase/auth";
import Rodape from '../Components/Rodape';

const googleProvider = new GoogleAuthProvider();

function LoginPage() {

  console.log('login');
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(null);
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


  const handleGoogleLogin = async () => {
    setError(null);

    try {
        const result = await signInWithPopup(auth, googleProvider);

        // As informações do usuário logado estão aqui:
        const user = result.user;
        const name = user.displayName;
        const email = user.email;
        const photoURL = user.photoURL;

        console.log("Login com Google bem-sucedido!");
        console.log("Nome:", name);
        console.log("E-mail:", email);
        console.log("Foto:", photoURL);

        // Redireciona
        navigate("/profiles");

      } catch (error) {
        // Trata erros (como o usuário fechar o pop-up ou negar permissões)
        console.error("Erro ao fazer login com Google:", error.code, error.message);
        setError("Falha ao entrar com Google. Tente novamente.");
      }
    };

  const handleSubmit = async (event) => {
    event.preventDefault();

    try {
      const userCredential = await signInWithEmailAndPassword(
        auth,
        email,
        password
      );

      const user = userCredential.user;
      console.log("Usuário logado com sucesso:", user);
      
      navigate("/profiles",
          { state: {
              message: `Bem-vindo(a), ${user.displayName || user.email}!`,
              type: "success"
            }
          }
      ); 
      
    } catch (error) {
      console.error("Erro ao fazer login:", error.code, error.message);
      
      if (error.code === 'auth/invalid-credential') {
        setError("E-mail ou senha inválidos. Tente novamente.");
      } else {
        setError("Ocorreu um erro ao tentar entrar. Tente novamente mais tarde.");
      }
    }
    
  };

  return (
    <div className="container-login">
      {/* Logotipo Netflix */}
      <img
        src="https://images.ctfassets.net/4cd45et68cgf/Rx83JoRDMkYNlMC9MKzcB/2b14d5a59fc3937afd3f03191e19502d/Netflix-Symbol.png?w=700&h=456"
        alt="Logotipo-NETFLIX"
        className="imagem-logo"
      />

      {/* 
      Imagem de fundo (caso queira ativar)
      <img
        src="https://assets.nflxext.com/ffe/siteui/vlv3/d482944d-eab4-4a64-89c9-a07a508a6e42/web/BR-pt-20250929-TRIFECTA-perspective_f86e1617-a2fa-4e69-9251-41c164062b2e_large.jpg"
        alt="Imagem-de-Fundo"
        className="background-image"
      />
      */}


      {alertMessage && (
          <div className={`alert-message ${alertMessage.type}`}>
              <p>{alertMessage.message}</p>
          </div>
      )}

      <form onSubmit={handleSubmit}>
        <h1>Entrar</h1>

        {/* Campo de E-mail */}
        <div className="input-field">
          <input
            type="text"
            placeholder="E-mail"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <FaUser className="icon" />
        </div>

        {/* Campo de Senha */}
        <div className="input-field">
          <input
            type="password"
            placeholder="Senha"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <FaLock className="icon" />
        </div>

        {/* <div className="recall-forget">
          <label>
            <input type="checkbox" />
            Lembre de mim
          </label>
        </div> */}

       
        {error && <p className="error-message" style={{ color: 'red' }}>{error}</p>}

        <div className="button-container">
          <button type="submit" className="btn-entrar">Entrar</button>

          <button 
              type="button" 
              onClick={handleGoogleLogin} 
              className="google-button"
          >
          <FcGoogle className="google-icon" />
          Entrar com Google
         </button>
        </div>
        

        {/* Link para registro */}
        <div className="signup-link">
          <p>
            Não tem uma conta? <Link to="/registro">Criar conta</Link>
          </p>
        </div>
      </form>
       <Rodape />
    </div>

    
  );
}

export default LoginPage;
