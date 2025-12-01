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
import { FaRegCommentDots } from "react-icons/fa"; // Ícone de Comentar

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
    
    onComentarClick 
  }) {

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
                  

                  <span className='icone-comentarios' onClick={onComentarClick}> 
                    <span className='total-comentarios-header'> {totalComentarios}</span>  
                    <IoChatboxEllipsesSharp   />
                  </span> 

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
                
                {/* BOTÃO PLAYLIST */}
                {inPlaylist ? (
                  <span className='estilo-lista active' onClick={onRemovePlaylist}>
                    <IoCheckmarkCircle color="#4CAF50" className='Lista'/> Na Playlist
                    {/* Feedback visual de perda (opcional, ou não mostra nada) */}
                  </span>
                ) : (
                  <span className='estilo-lista' onClick={onAddPlaylist}>
                    <IoAddCircleOutline color ="000000" className='Lista'/>
                    Playlist <span className="pontos-badge">+5⭐</span> {/* AQUI */}
                  </span>
                )}

                {/* BOTÃO CURTIR */}
                {curtiu ? (
                  <span className='estilo-lista active' onClick={onRemoveCurtida}>
                    <IoHeart color="#E50914" className='Lista'/> Curtido ({totalCurtidas})
                  </span>
                ) : (
                  <span className='estilo-lista' onClick={onCurtir}>
                    <IoHeartOutline color ="000000" className='Lista'/>
                    Curtir ({totalCurtidas}) <span className="pontos-badge">+5⭐</span> {/* AQUI */}
                  </span>
                )}
            </div>
            
            <div className='card-menu' >
               <span className='estilo-lista comentario1' onClick={onComentarClick}>
                  <FaRegCommentDots className='Icone'/> 
                  COMENTAR <span className="pontos-badge">+10⭐</span> 
              </span>
              
              <Link to={`/${filme.tipo}/${filme.id}/comentarios`} className='estilo-lista'> comentarios </Link>
          </div>
        </div>
      </div>
    );
}

export default FilmeHeader;