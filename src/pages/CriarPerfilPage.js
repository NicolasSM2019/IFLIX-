import "./CriarPerfilPage.css";
import { useState } from "react";
import usuarioRepository from "../Repositories/UsuarioRepository";

function CriarPerfilPage({ notifyParent = () => {} }) {
  const [nome, setNome] = useState("");
  const [imagemUrl, setImagemUrl] = useState("");
  const currentUser = { uid: "usuario-demo", displayName: "Usuário Demo" };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!nome.trim()) {
      alert("O nome do perfil é obrigatório!");
      return;
    }

    const novoPerfil = usuarioRepository.addPerfil(currentUser, nome, imagemUrl);
    notifyParent(novoPerfil);

    window.scrollTo({ top: 0, behavior: "smooth" });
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
