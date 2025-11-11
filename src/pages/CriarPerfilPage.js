import React, { useState } from "react";
import "./CriarPerfilPage.css";
import usuarioRepository from "../Repositories/UsuarioRepository";
import { useAuth } from "../context/AuthContext";

function CriarPerfilPage({ notifyParent = () => {} }) {

  const { currentUser } = useAuth();

  const [nome, setNome] = useState("");
  const [imagemUrl, setImagemUrl] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!nome.trim()) {
      alert("O nome do perfil é obrigatório!");
      return;
    }

    console.log(nome);
    console.log(imagemUrl);

    const result = await usuarioRepository.addPerfil(currentUser, nome, imagemUrl);

    notifyParent(result);

    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });

    setNome("");
    setImagemUrl("");
  };

  return (
    <form className="criar-perfil-form" onSubmit={handleSubmit}>
      <h3>Criar Novo Perfil</h3>

      <input
        type="text"
        placeholder="Nome do perfil"
        value={nome}
        onChange={(e) => setNome(e.target.value)}
      />

      <input
        type="text"
        placeholder="URL da imagem (opcional)"
        value={imagemUrl}
        onChange={(e) => setImagemUrl(e.target.value)}
      />

      <button type="submit">Adicionar</button>
    </form>
  );
}

export default CriarPerfilPage;
