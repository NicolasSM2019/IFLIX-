import React, { useState, useEffect, useRef } from 'react'; 
import './TrendsPage.css';
import trendsService from '../Services/TrendsService';
import NavBar from '../Components/NavBar';
import { Link } from 'react-router-dom';
import CardFilmeExtendido from '../Components/CardFilmeExtendido';
import Rodape from '../Components/Rodape';
import avaliacaoFilmeRepository from '../Repositories/AvaliacaoFilmeRepository'; 
import { FaStar, FaChevronLeft, FaChevronRight } from "react-icons/fa";

const CarrosselDeComentarios = ({ comentarios }) => {
  const scrollRef = useRef(null);
  
  const handleScroll = (event, scrollOffset) => {
    event.stopPropagation(); 
    event.preventDefault();  
    if(scrollRef.current) {
      scrollRef.current.scrollLeft += scrollOffset;
    }
  }

  if (comentarios.length === 0) {
    return (
      <div className="trends-carrosel-container" style={{padding: '10px 0'}}>
          <strong className='trends-carrosel-titulo'>Avaliações</strong>
          <p style={{marginTop: '10px', color: '#888'}}>Nenhum comentário para este título ainda.</p>
      </div>
    );
  }
  
  return (
    <div className="trends-carrosel-container">
        <strong className='trends-carrosel-titulo'>Avaliações</strong>

        <button className="trends-carrosel-arrow trends-arrow-left" onClick={(e) => handleScroll(e, -320)}>
          <FaChevronLeft size={20} />
        </button>

        <div className='trends-carrosel-lista' ref={scrollRef}>
          {comentarios.map((review) => {
            
            const userId = review.author_details?.userId;
            
            const autor = review.author || "Usuário";
            const detalhesAutor = review.author_details;
            const conteudo = review.content;
            const dataCriacao = review.created_at ? new Date(review.created_at).toLocaleDateString('pt-BR') : '';
            const avatarPath = detalhesAutor?.avatar_path 
              ? (detalhesAutor.avatar_path.startsWith('/') ? `https://image.tmdb.org/t/p/w45${detalhesAutor.avatar_path}` : detalhesAutor.avatar_path)
              : `https://ui-avatars.com/api/?name=${autor.replace(/\s/g, "+")}`;

            const CardJSX = (
              <div className='trends-carrosel-card' style={{ cursor: userId ? 'pointer' : 'default' }}>
                <div className="trends-carrosel-header">
                  <img src={avatarPath} className='trends-avatar' alt={`avatar de ${autor}`} />
                  <strong>{autor}</strong>
                  {detalhesAutor?.rating && (
                    <span className='trends-nota-usuario'>
                      <FaStar className='trends-estrela' /> {detalhesAutor.rating.toFixed(1)}
                    </span>
                  )}
                </div>
                <p className="trends-card-texto">{conteudo}</p>
                <div className='trends-card-footer'>
                  <span className="trends-data">Publicado em: {dataCriacao}</span>
                </div>
              </div>
            );

            if (userId) {
              return (
                <Link to={`/usuario/${userId}`} key={review.id} className="trends-card-link">
                  {CardJSX}
                </Link>
              );
            } 
            else {
              return (
                <div key={review.id}>
                  {CardJSX}
                </div>
              );
            }
          })}
        </div>

        <button className="trends-carrosel-arrow trends-arrow-right" onClick={(e) => handleScroll(e, 320)}>
          <FaChevronRight size={20}  />
        </button>
    </div>
  );
}
function TrendsPage() {
    const [topFilmes, setTopFilmes] = useState([]);
    const [carregando, setCarregando] = useState(true);

    useEffect(() => {
        const buscarDados = async () => {
            try {
                const filmesTMDb = await trendsService.getPorComentarios(10);
                const promessasDeComentarios = filmesTMDb.map(filme => 
                    avaliacaoFilmeRepository.getAvaliacoesByFilme(Number(filme.id))
                );
                const listasDeComentariosFirebase = await Promise.all(promessasDeComentarios);

                const filmesCompletos = filmesTMDb.map((filme, index) => {
                    const comentariosTMDb = filme.comentarios || []; 
                    const comentariosFirebase = listasDeComentariosFirebase[index] || []; 
                    
                    const comentariosFirebaseFormatados = comentariosFirebase.map(fbComment => ({
                        author: fbComment.perfilNome || "Usuário", 
                        content: fbComment.conteudo, 
                        id: fbComment.id,
                        author_details: {
                          avatar_path: fbComment.perfilImagemUrl || null, 
                          rating: fbComment.avaliacaoNota, 
                          userId: fbComment.userId 
                        },
                        created_at: fbComment.dataAvaliacao?.toDate().toISOString() || new Date().toISOString()
                    }));
                    
                    const comentariosJuntos = [...comentariosFirebaseFormatados, ...comentariosTMDb];
                    return { ...filme, comentarios: comentariosJuntos };
                });
                setTopFilmes(filmesCompletos); 
            } catch (error) {
                console.error("Erro na página Trends:", error);
            } finally {
                setCarregando(false);
            }
        };
        buscarDados();
    }, []); 

    if (carregando) {
    }
    return (
        <div className='container'>
            <div className='navbar'>
                <NavBar />
            </div>
            <div className='container-trends'>
                {
                    topFilmes.map((filme) => 
                        <div className='container-filmeComentado' key={filme.id}> 
                            <div className='filme-box'>
                                <CardFilmeExtendido filme={filme} />
                            </div>                            
                            <Link className='comentarios-box' to={`/${filme.tipo}/${filme.id}/comentarios`}>                         
                                <CarrosselDeComentarios
                                    comentarios={filme.comentarios} 
                                />
                            </Link>
                        </div>     
                    )
                }
            </div>
             <Rodape />
        </div>
    );
}

export default TrendsPage;