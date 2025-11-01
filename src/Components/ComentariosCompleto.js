import './ComentarioCompleto.css';
import { FaStar } from "react-icons/fa";

function ComentariosCompleto({ comentarios = [], nota_avaliacao, showAvaliacao = true, descricaoFilme, filme }) {

  const HeaderDoFilme = () => (
    <div className='comentario-header-detalhes'>
      
      {filme && (
        <img 
          src={filme.fotoThumbnail} 
          alt={`Pôster de ${filme.titulo}`}
          className='comentario-header-poster' 
        />
      )}
      
      <div className='comentario-header-info'>
        
        <div className='header-titulo-e-nota'>
          {filme && <h1 className='comentario-header-titulo'>{filme.titulo}</h1>}

          {showAvaliacao && (
            <div className='info-avaliacao-Pagecompleto'>
              <strong className='avaliação-texto-Pagecompleto'>
                <span> <FaStar className='estrela-pagecompleto' /> {nota_avaliacao ? nota_avaliacao.toFixed(1) : '0'}</span>
                <span className='barra-dez'>/10</span>
              </strong>
            </div>
          )}
        </div>
        {descricaoFilme && (
          <div className="comentario-descricao-container">
            <h3>Sinopse</h3>
            <p>{descricaoFilme}</p>
          </div>
        )}
      </div>
    </div>
  );


  if (comentarios.length === 0) {
    return (
      <div className='all-container-Pagecompleto'>
        <HeaderDoFilme />
        <div className="comentario-container-Pagecompleto">
            <strong className='avalicao-Pagecompleto'>Avaliações</strong>
            <p style={{marginTop: '10px'}}>Nenhum comentário para este título ainda.</p>
        </div>
      </div>
    );
  }

  return (
    <div className='all-container-Pagecompleto'>
      <HeaderDoFilme />
      
      <div className="comentario-container-Pagecompleto">
          <strong className='avalicao-Pagecompleto'>Avaliações</strong>
          
          <div className='lista-comentarios-Pagecompleto'>
            {comentarios.map((review) => {
              const autor = review.author;
              const detalhesAutor = review.author_details;
              const conteudo = review.content;
              const dataCriacao = new Date(review.created_at).toLocaleDateString('pt-BR');
              const avatarPath = detalhesAutor.avatar_path ? `https://image.tmdb.org/t/p/w45${detalhesAutor.avatar_path}` : 'https://via.placeholder.com/45';

              return (
                <div className='comentario-Pagecompleto' key={review.id}>
                  <div className="comentario-header-Pagecompleto">
                    <img src={avatarPath} className='foto-avatar-comentario-Pagecompleto' alt={`avatar de ${autor}`} />
                    <strong>{autor}</strong>
                  </div>
                  <p className="comentario-texto-Pagecompleto">{conteudo}</p>
                  <div className='estrelas-Pagecompleto'>
                    <span className="comentario-data-Pagecompleto">Publicado em: {dataCriacao}</span>
                  </div>
                </div>
              );
            })}
          </div>
      </div>
    </div>
  );
}

export default ComentariosCompleto;