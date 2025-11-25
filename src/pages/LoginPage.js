import "./LoginPage.css";
import { useEffect, useState } from "react";
import { FaUser, FaLock } from "react-icons/fa";
import { FcGoogle } from "react-icons/fc";

import { Link, useNavigate, useLocation } from "react-router-dom";

import { auth } from "../firebase";
import { GoogleAuthProvider, signInWithPopup } from "firebase/auth";
import { signInWithEmailAndPassword } from "firebase/auth";
import Rodape from '../Components/Rodape';
import LoadingScreen from '../Components/LoadingScreen'; 

const googleProvider = new GoogleAuthProvider();

function LoginPage() {

  console.log('login');
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(null);
  const [isLoading, setIsLoading] = useState(true); 
  const navigate = useNavigate();

  const location = useLocation();
  const [alertMessage, setAlertMessage] = useState(null);

  useEffect(() => {
    
    const timer = setTimeout(() => {
      setIsLoading(false); 
    }, 800); 

      if (location.state?.message) {
          setAlertMessage({
              message: location.state.message,
              type: location.state.type 
          });
          
          navigate(location.pathname, { replace: true, state: {} });
      }

    return () => clearTimeout(timer); 
  }, [location.state, location.pathname, navigate]);


  const handleGoogleLogin = async () => {
    setError(null);
    setIsLoading(true); 

    try {
        const result = await signInWithPopup(auth, googleProvider);
        const user = result.user;
        console.log("Login com Google bem-sucedido!");
        navigate("/profiles");

      } catch (error) {
        console.error("Erro ao fazer login com Google:", error.code, error.message);
        setError("Falha ao entrar com Google. Tente novamente.");
      } finally {
        setIsLoading(false); 
      }
    };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setIsLoading(true); 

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
    } finally {
        setIsLoading(false); 
      }
    
  };

  return (
    <>
      {isLoading && <LoadingScreen />} 
      
      
      <div className={`page-wrapper-login ${isLoading ? 'hidden' : ''}`}>
        <div className="conteudo-principal"> 

          <div className="container-login">
            <img
              src="/CineLogo.png"
              className="imagem-logo"
            />

            {alertMessage && (
              <div className={`alert-message ${alertMessage.type}`}>
                <p>{alertMessage.message}</p>
              </div>
            )}

            <form onSubmit={handleSubmit}>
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
              
             
              <div className="signup-link">
                <p>
                  Não tem uma conta? <Link to="/registro">Criar conta</Link>
                </p>
              </div>
            </form>
              
          </div>
        </div> 
        <Rodape />
      </div> 
    </>
  );
}

export default LoginPage;