import "./FilmeHeader.css";
import { IoAddCircleOutline } from "react-icons/io5";
import { FaPlay, FaThumbsUp } from "react-icons/fa";
import { Link } from "react-router-dom";

function FilmeHeader({
  filme,
  onAssistirClicado,
  onAddPlaylist = () => {},
  onCurtir = () => {},
}) {
  if (!filme) return null;

  return (
    <div
      className="FilmeHeader"
      style={{ backgroundImage: `url(${filme.imagem_fundo || filme.poster})` }}
    >
      <div className="overlay">
        <div className="header-content">
          {/* Nome e informações principais */}
          <h1 className="NomeFilme">{filme.titulo}</h1>

          <div className="caracteristicas">
            <span className="ano">{filme.ano_lancamento || "2024"}</span>
            <span
              className={
                "faixa-etaria-icon " +
                (filme.faixa_etaria >= 16 ? "icon-red" : "icon-green")
              }
            >
              +{filme.faixa_etaria || "14"}
            </span>
            <span className="hd-texto">HD</span>
            <span className="duracao">{filme.duracao || "1h 57min"}</span>
            <span className="genero">{filme.genero}</span>
          </div>

          {/* Sinopse */}
          <p className="descricao">
            {filme.sinopse ||
              "Em um futuro não tão distante, um herói improvável precisa desafiar forças misteriosas para salvar o que ama."}
          </p>

          {/* Botões de ação */}
          <div className="botoes">
            <span className="botao-assistir" onClick={onAssistirClicado}>
              <FaPlay className="icone" /> Assistir
            </span>
            <span className="botao-lista" onClick={onAddPlaylist}>
              <IoAddCircleOutline className="icone" /> Minha Lista
            </span>
            <span className="botao-curtir" onClick={onCurtir}>
              <FaThumbsUp className="icone" /> Curtir
            </span>
          </div>

          {/* Menu inferior */}
          <div className="card-menu">
            <Link className="cor-visao" to={`/detalhes/${filme.id}`}>
              DETALHES
            </Link>
            <Link className="cor-visao">COMENTÁRIOS</Link>
            <Link className="cor-visao" to="/catalogo">
              TÍTULOS SEMELHANTES
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default FilmeHeader;
