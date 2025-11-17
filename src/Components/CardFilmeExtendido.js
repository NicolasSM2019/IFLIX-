import { Link } from "react-router-dom";
import "./CardFilmeExtendido.css";
import filmesService from "../Services/FilmesService";
import { FaStar,FaRegComments,FaRegCommentDots } from "react-icons/fa6";
import { LiaCommentsSolid } from "react-icons/lia";
import { MdStars } from "react-icons/md";

function CardFilmeExtendido({ filme }) { // A prop 'key' é usada pelo React e não precisa ser passada para dentro

    if (!filme) {
        return null;
    }

    const handleAddClicado = () => {
        // Esta função será executada ANTES da navegação acontecer
        filmesService.addFilmeClicado(filme);
    }

    //const notaAvaliacao = Math.round(filme.nota_avaliacao);

    return (
        <Link 
            to={`/filme/${filme.tipo}/${filme.id}`} 
            className='container-filme' 
            onClick={handleAddClicado}
        >
            <div className='header-filme'>
            </div>

            <div className='img-container' >
                <div className='filme-subtitulo'>
                    <div className="notas">
                        <div className='subitem-header'><MdStars className='star' /> {filme.nota_avaliacao}</div>
                        <div className='subitem-header faixa'>{filme.faixa_etaria}</div>
                    </div>
                    <div className="comentarios"> 
                        <div className='subitem-header'><LiaCommentsSolid className='comment' /> {filme.curtidas}</div>
                    </div>
                </div>
                <img src={filme.fotoThumbnail} className='foto' alt={filme.titulo} />
            </div>

<<<<<<< HEAD
            <div className='filme-subtitulo'>
                <div className='subitem-header faixa'>{filme.faixa_etaria}</div>
            </div>
=======
           
>>>>>>> a0ee32b73f1bb9b231304520688736c4a857f149

            {filme.temporadas &&
                <div className='item-opcional'>{filme.temporadas}</div>
            }
            
            <div className='introducao'>
            {filme.sinopse.length > 165 ? filme.sinopse.slice(0, 165) + '...' : filme.sinopse}
            </div>


            
            <div className='footer-filme'>
                <div className='footer-item'> {filme.elenco}</div>
                <div className='footer-item'> {filme.genero}</div>
                <div className='footer-item'>Lançamento: {filme.ano_lancamento}</div>
                {filme.indicacoes_premios?.length > 0 &&
                    <div className='footer-item'>Indicações: {filme.indicacoes_premios}</div>
                }
            </div> 
            
        </Link>
    );
}

export default CardFilmeExtendido;