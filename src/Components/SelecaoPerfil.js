import "./SelecaoPerfil.css";
import BotaoVazado from "./BotaoVazado";
import CardPerfil from "./CardPerfil";
import usuarioRepository from "../Repositories/UsuarioRepository";


function SelecaoPerfil ({listaDePerfis, onDeletePerfil = () => {}}) {

    const handleDelete = async (perfil) => {
       onDeletePerfil(perfil);
    }


    return(
        <div className="selecao-perfil">
            <h2>
                Qual perfil? 
            </h2>

            <div className="janelas">
              {
                  listaDePerfis.map(perfil => 
                      <CardPerfil key={perfil.id} perfil={perfil} notifyDelete={handleDelete}/>
                  )
                }   

            </div>
            <BotaoVazado />
        </div>
    );
}

export default SelecaoPerfil;