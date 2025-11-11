import "./CardPerfil.css";
import { Link } from 'react-router-dom';

const CardPerfil = ({ perfil, notifyDelete = () => {} }) => {

    const handleClick = () => {
        localStorage.setItem('perfilLogado', JSON.stringify(perfil));
    }

    const handleDelete = async (perfilSelecionado) => {
        console.log('delete');
        console.log(perfilSelecionado);

        notifyDelete(perfilSelecionado);

    }


    
    const inicial = perfil.nome ? perfil.nome[0].toUpperCase() : '?';

    let nomeExibido = "";
    if (perfil.nome) {
      const palavras = perfil.nome.split(' '); 
      if (palavras.length > 1) {
        nomeExibido = `${palavras[0]} ${palavras[1]}`; 
      } else {
        nomeExibido = perfil.nome; 
      }
    }
    if (!nomeExibido) {
      nomeExibido = "Sem Nome";
    }

    return (
        <>
            <Link to="/home" className="Perfil" onClick={handleClick}>

                {perfil.imagemUrl ? (
                    <img 
                        src={perfil.imagemUrl} 
                        className="fotoPerfil" 
                        alt={`Foto de ${perfil.nome}`}
                    />
                ) : (
                    <div className="avatar-inicial-container">
                        <span className="avatar-inicial-letra">{inicial}</span>
                    </div>
                )}
                
                <span className='NomePerfil'>
                    {nomeExibido}
                </span>

                


            </Link>
            <span className="btnRemover" onClick={() => handleDelete(perfil)}>
                remover
            </span>
        </>
        
    );
}

export default CardPerfil;