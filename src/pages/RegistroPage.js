import "./RegistroPage.css";
import { useState } from "react";
import { FaUser, FaLock, FaEnvelope } from "react-icons/fa";
import { Link, useNavigate } from "react-router-dom";

import { auth } from "../firebase";
import { createUserWithEmailAndPassword, updateProfile } from "firebase/auth";
import usuarioRepository from "../Repositories/UsuarioRepository";
import Rodape from '../Components/Rodape';

function RegistroPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState(null); // Para exibir erros
  const navigate = useNavigate(); // Instância para navegação

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (password !== confirmPassword) {
      alert("As senhas não coincidem!");
      return;
    }
   
    try {
      const userCredential = await createUserWithEmailAndPassword(
        auth,
        email,
        password
      );

      const user = userCredential.user;

      await updateProfile(user, {
        displayName: name,
      });

      await usuarioRepository.addUsuario(user, name, email);

      await usuarioRepository.addPerfil(user, name);

      await usuarioRepository.addPerfil(user, "Mãe de " + name);

      await usuarioRepository.addPerfil(user, name + "do Gera");

      // await setDoc(doc(db, "users", user.uid), {
      //       uid: user.uid,
      //       nomeCompleto: name,
      //       email: email,
      //       dataRegistro: new Date(),
      //       perfilImage: 'url-da-imagem-padrao.png' 
      // });

      console.log("Usuário cadastrado com sucesso e nome salvo:", user);
      
      navigate("/", {state: { 
              message: "🎉 Conta criada com sucesso! Faça login para continuar.",
              type: "success"
          }
      });

    } catch(error) {
      console.error("Erro ao cadastrar:", error.code, error.message);
      
      if (error.code === 'auth/email-already-in-use') {
        setError("Este e-mail já está em uso.");
      } else if (error.code === 'auth/weak-password') {
        setError("A senha deve ter no mínimo 6 caracteres.");
      } else {
        setError("Erro ao criar conta. Verifique os dados e tente novamente.");
      }
    }
  };

  return (
    <div className="registro-container">
      <form onSubmit={handleSubmit}>
        <h1>Crie sua conta</h1>

        {/* Campo Nome completo */}
        <div className="input-field">
          <input
            type="text"
            placeholder="Nome completo"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <FaUser className="icon" />
        </div>

        {/* Campo E-mail */}
        <div className="input-field">
          <input
            type="email"
            placeholder="E-mail"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <FaEnvelope className="icon" />
        </div>

        {/* Campo Senha */}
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

        {/* Campo Confirmar Senha */}
        <div className="input-field">
          <input
            type="password"
            placeholder="Confirme a senha"
            required
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
          />
          <FaLock className="icon" />
        </div>

        {error && <p className="error-message">{error}</p>} {/* Exibe o erro */}

       
        <button type="submit" > Registrar</button>
        

        {/* Link para Login */}
        <div className="login-link">
          <p>
            Já tem uma conta? <Link to="/">Login</Link>
          </p>
        </div>
      </form>

       <Rodape />
    </div>
  );
}

export default RegistroPage;
