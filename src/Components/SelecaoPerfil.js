import "./SelecaoPerfil.css";
import BotaoVazado from "./BotaoVazado";
import CardPerfil from "./CardPerfil";

function SelecaoPerfil({ listaDePerfis, onDeletePerfil = () => {} }) {
  return (
    <div className="selecao-perfil">
      <h2>Qual perfil?</h2>
      <div className="janelas">
        {listaDePerfis.map((perfil) => (
          <CardPerfil key={perfil.id} perfil={perfil} notifyDelete={onDeletePerfil} />
        ))}
      </div>
      <BotaoVazado />
    </div>
  );
}

export default SelecaoPerfil;
