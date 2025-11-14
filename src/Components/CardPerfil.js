import "./CardPerfil.css";
import { Link } from "react-router-dom";

const CardPerfil = ({ perfil, notifyDelete = () => {} }) => {
  const handleClick = () => {
    localStorage.setItem("perfilLogado", JSON.stringify(perfil));
  };

  const handleDelete = () => {
    notifyDelete(perfil);
  };

  const inicial = perfil.nome ? perfil.nome[0].toUpperCase() : "?";
  const nomeExibido = perfil.nome || "Sem Nome";

  return (
    <div className="perfil-wrapper">
      <Link to="/home" className="Perfil" onClick={handleClick}>
        {perfil.imagemUrl ? (
          <img src={perfil.imagemUrl} className="fotoPerfil" alt={perfil.nome} />
        ) : (
          <div className="avatar-inicial-container">
            <span className="avatar-inicial-letra">{inicial}</span>
          </div>
        )}
        <span className="NomePerfil">{nomeExibido}</span>
      </Link>

      <span className="btnRemover" onClick={handleDelete}>
        remover
      </span>
    </div>
  );
};

export default CardPerfil;
