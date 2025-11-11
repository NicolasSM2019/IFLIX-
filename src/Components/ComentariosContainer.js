import './ComentariosContainer.css'
import { FaStar, FaChevronLeft, FaChevronRight } from "react-icons/fa";
import { useRef } from 'react';

function ComentariosContainer({ comentarios = [], nota_avaliacao, showAvaliacao = true }) {

  // 1. Cria a referência para "pegar" o container da lista
  const scrollRef = useRef(null);

  // 2. Função para mover o scroll
  const handleScroll = (scrollOffset) => {
    if(scrollRef.current) {
      scrollRef.current.scrollLeft += scrollOffset;
    }
  }

  // Bloco 'Sem Comentários' (Nenhuma mudança aqui)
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
  
  // Bloco 'Com Comentários'
  return (
    <div className='all-container'>
      {/* Bloco de Avaliação Média (sem mudanças) */}
      {showAvaliacao && 
          <div className='info-avaliacao'>
            <strong>Avaliação Média: </strong>
            <strong className='avaliação-texto'>
              <span> <FaStar className='estrela' /> {nota_avaliacao ? nota_avaliacao.toFixed(1) : '0'}/10</span>
            </strong>
          </div>
      }
      
      {/* 3. O Container Principal (Pai de todos os comentários) */}
      <div className="comentario-container">
          
          {/* 4. Seta Esquerda */}
          <button className="scroll-arrow arrow-left" onClick={() => handleScroll(-300)}>
            <FaChevronLeft size={20} />
          </button>

          {/* 5. A Lista (Carrossel) - Adicionado 'ref={scrollRef}' */}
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
                // 6. O Card - Classe corrigida para 'comentario'
                <div className='comentario' key={review.id}> 
                  <div className="comentario-header">
                    <img src={avatarFinal} className='foto-avatar-comentario' alt={`avatar de ${autor}`} />
                    <strong>{autor}</strong>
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

          {/* 7. Seta Direita */}
          <button className="scroll-arrow arrow-right" onClick={() => handleScroll(300)}>
            <FaChevronRight size={20} />
          </button>

      </div>
    </div>
  );
}

export default ComentariosContainer;