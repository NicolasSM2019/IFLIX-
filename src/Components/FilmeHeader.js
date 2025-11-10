import './FilmeHeader.css'
import { Link } from 'react-router-dom' 
import { FaPlay } from "react-icons/fa";
import { 
  IoAddCircleOutline,
  IoCheckmarkCircle,
  IoHeartOutline,
  IoHeart
} from 'react-icons/io5'; 
import { IoChatboxEllipsesSharp } from "react-icons/io5";



function FilmeHeader({ 
    filme,
    onAssistirClicado,
    curtiu,
    inPlaylist,
    totalCurtidas,
    onAddPlaylist,
    onRemovePlaylist,
    onCurtir,
    onRemoveCurtida,
    totalComentarios,
  }
  ) {

    if (!filme) {
      return null; 
    }

    return (
      <div className='PaiHeader'>
        <div className='FilmeHeader'>
          <div className='infoFilme'>
            <div className='NomeFilme'>{filme.titulo}</div> 
            <div className='Tempo'>{filme.duracao}</div>
            <div className='caracteristicas'>
              <div className='lancamento'>{filme.ano_lancamento}</div>
              <div className='temporadas'>{filme.temporadas}</div>
                  <span className='hd-texto'>HD</span>
                  <Link className='icone-comentarios' to={`/${filme.tipo}/${filme.id}/comentarios`}> <span className='total-comentarios-header'> {totalComentarios}</span>  <IoChatboxEllipsesSharp  /></Link> 

            </div>
          
          </div>
        </div>
        <div className='classificacao'>
            <span className={ "faixa-etaria-icon " + (filme.faixa_etaria >= "16" ? "icon-red":"icon-green")}>
                {filme.faixa_etaria}+
            </span>
            <div className='sobre'>{filme.genero}</div>
        </div>
        <div className='descricao'>
          <div className='texto'>
              {filme.sinopse}
          </div>
            <div className='Botoes-detalhes'>
                <span className='estilo-botao' onClick={onAssistirClicado}> 
                  <FaPlay color ="000000" className='Icone'/> Assistir
                </span>
                {inPlaylist ? (
                  <span className='estilo-lista active' onClick={onRemovePlaylist}>
                    <IoCheckmarkCircle color="#4CAF50" className='Lista'/> Na Playlist
                  </span>
                ) : (
                  <span className='estilo-lista' onClick={onAddPlaylist}>
                    <IoAddCircleOutline color ="000000" className='Lista'/>Playlist
                  </span>
                )}
                {curtiu ? (
                  <span className='estilo-lista active' onClick={onRemoveCurtida}>
                    <IoHeart color="#E50914" className='Lista'/> Curtido ({totalCurtidas})
                  </span>
                ) : (
                  <span className='estilo-lista' onClick={onCurtir}>
                    <IoHeartOutline color ="000000" className='Lista'/>Curtir ({totalCurtidas})
                  </span>
                )}
            </div>
          <div className='card-menu' >
              <Link className='estilo-lista comentario' >
                  COMENTAR
              </Link>
          </div>
        </div>
      </div>
    );
  };

export default FilmeHeader;
