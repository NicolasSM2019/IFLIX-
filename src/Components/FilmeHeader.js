import './FilmeHeader.css'
import { Link } from 'react-router-dom' 
import { FaPlay } from "react-icons/fa";
// 1. Imports corrigidos (sem duplicatas)
import { 
  IoAddCircleOutline,
  IoCheckmarkCircle,
  IoHeartOutline,
  IoHeart
} from 'react-icons/io5'; 


function FilmeHeader({ 
    // 2. Props que faltavam adicionadas
    filme,
    onAssistirClicado,

    // Suas props do Firebase
    curtiu,
    inPlaylist,
    totalCurtidas,
    onAddPlaylist,
    onRemovePlaylist,
    onCurtir,
    onRemoveCurtida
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
              <Link className='cor-visao'to={`/${filme.tipo}/${filme.id}/comentarios`} >
                  COMENTÁRIOS
              </Link>
              <Link className='cor-visao' to={'/catalogo'}> 
                  TITULOS SEMELHANTES 
              </Link>
          </div>
        </div>
      </div>
    )
}

export default FilmeHeader;