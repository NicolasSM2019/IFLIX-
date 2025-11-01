import "./CardPerfil.css";
import {Link} from 'react-router-dom'

const CardPerfil = ({ perfil }) => {

    const handleClick = () => {
        localStorage.setItem('perfilLogado', JSON.stringify(perfil));
    }

    return(

        <Link to="/home" className="Perfil" onClick={handleClick}>

            <img src={perfil.avatarImage} className="fotoPerfil" alt="foto-perfil"></img>

            <span className='NomePerfil'>
                
                {perfil.apelidoName}
            </span>

        </Link>

    );

}

export default CardPerfil;