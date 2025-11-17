import "./BotaoVazado.css";
import { Link } from "react-router-dom";

function BotaoVazado() {

  const handleClick = () => {
    window.scrollTo({
      top: document.body.scrollHeight,
      behavior: "smooth"
    });
  };

  return (
    <Link 
      to="/profiles"          
      className="botao-vazado"
      onClick={handleClick} 
    >
      GERENCIAR PERFIL
    </Link>
  );
}

export default BotaoVazado;
