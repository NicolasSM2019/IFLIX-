import "./SelecaoPerfil.css";
import CardPerfil from "./CardPerfil";
import { Link } from "react-router-dom";

function SelecaoPerfil({ listaDePerfis, onDeletePerfil = () => {} }) {

  const handleAddClick = () => {
    window.scrollTo({
      top: document.body.scrollHeight,
      behavior: "smooth"
    });
  };


  return (
    <div className="selecao-perfil">
      {
        listaDePerfis?.length != 0 && 
        <>
          <h2>Qual perfil?</h2>
          <div className="janelas">
            {listaDePerfis.map((perfil) => (
              <CardPerfil key={perfil.id} perfil={perfil} notifyDelete={onDeletePerfil} />
            ))}
          </div>
        </>
      }

      {
        listaDePerfis.length == 0 &&
          <>
          <div className="nenhum-perfil">
            <h2>Nenhum perfil encontrado.</h2>
          </div>
          </>
      }
          
      
      
      <Link 
        to="/profiles"          
        className="botao-vazado"
        onClick={handleAddClick} 
      >
        GERENCIAR PERFIS
      </Link>
    </div>
  );
}

export default SelecaoPerfil;
