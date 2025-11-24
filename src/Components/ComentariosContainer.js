import './ComentariosContainer.css'
import { FaStar, FaChevronLeft, FaChevronRight } from "react-icons/fa";
import { useRef } from 'react';
import { Link } from 'react-router-dom';

function ComentariosContainer({ comentarios = [], nota_avaliacao, showAvaliacao = true }) {

  const scrollRef = useRef(null);

  const handleScroll = (scrollOffset) => {
    if(scrollRef.current) {
      scrollRef.current.scrollLeft += scrollOffset;
    }
  }

  if (comentarios.length === 0) {
    return (
      <div className='all-container'>
        {showAvaliacao && (
            <div className='info-avaliacao'>
              <strong>Avaliação Média: </strong>
              <strong className='avaliação-texto'>
                <span> <FaStar className='estrela' /> {nota_avaliacao ? nota_avaliacao.toFixed(1) : '0' }/10</span>
              </strong>
            </div>
        )}
        <div className="comentario-container">
            <strong className='avalicao'>Avaliações</strong>
            <p style={{marginTop: '10px'}}>Nenhum comentário para este título ainda.</p>
        </div>
      </div>
    );
  }
  
  return (
    <div className='all-container'>
      {showAvaliacao && 
          <div className='info-avaliacao'>
            <strong>Avaliação Média: </strong>
            <strong className='avaliação-texto'>
              <span> <FaStar className='estrela' /> {nota_avaliacao ? nota_avaliacao.toFixed(1) : '0'}/10</span>
            </strong>
          </div>
      }
      
      <div className="comentario-container">
          
          <button className="scroll-arrow arrow-left" onClick={() => handleScroll(-300)}>
            <FaChevronLeft size={20} />
          </button>

          <div className='lista-comentarios' ref={scrollRef}>
            {comentarios.map((review) => {
              const autor = review.author || "Usuário";
              const detalhesAutor = review.author_details;
              const conteudo = review.content;
              const dataCriacao = new Date(review.created_at).toLocaleDateString('pt-BR');
              
              const avatarPathReal = detalhesAutor?.avatar_path;              
              const placeholderAvatar = `https://ui-avatars.com/api/?name=${autor.replace(/\s/g, "+")}&background=333&color=fff&size=45`;
              const avatarFinal = avatarPathReal || placeholderAvatar;

              return (
                <div className='comentario' key={review.id}> 
                  <div className="comentario-header">
                    <Link to={`/usuario/${review.author_details?.username}`} className="link" >
                      <img src={avatarFinal} className='foto-avatar-comentario' alt={`avatar de ${autor}`} />
                      <strong>{autor}</strong>
                    </Link>
                  </div>
                  <p className="comentario-texto" style={{ color: '#f0f0f0', textAlign: 'left' }}>
                    {conteudo}
                  </p>
                  <div className='estrelas'>
                    <span className="comentario-data">Publicado em: {dataCriacao}</span>
                  </div>
                </div>
              );
            })}
          </div>

          <button className="scroll-arrow arrow-right" onClick={() => handleScroll(300)}>
            <FaChevronRight size={20} />
          </button>

      </div>
    </div>
  );
}

export default ComentariosContainer;