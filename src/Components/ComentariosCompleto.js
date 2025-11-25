import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom'; 
import './ComentarioCompleto.css';
import { FaStar } from "react-icons/fa";

import FilmesServiceApi from '../Services/FilmesServiceApi'; 
import avaliacaoFilmeRepository from '../Repositories/AvaliacaoFilmeRepository'; 

import NavBar from './NavBar';
import { useAuth } from '../context/AuthContext'; 

function ComentariosCompleto() { 

    const { tipo, id } = useParams(); 
    const [comentarios, setComentarios] = useState([]);
    const [filme, setFilme] = useState(null); 
    const [isLoading, setIsLoading] = useState(true); 
    const { currentUser } = useAuth(); 

    useEffect(() => {
        const buscarDados = async () => {
            if (id && tipo) {
                setIsLoading(true); 
                try {
                    const [dataComentariosFirebase, dataFilme, dataComentariosTMDb] = await Promise.all([
                        avaliacaoFilmeRepository.getAvaliacoesByFilme(Number(id)), 
                        FilmesServiceApi.getById(id, tipo),
                        FilmesServiceApi.getComentarios(id, tipo)                  
                    ]);
                    
                    const comentariosFirebase = dataComentariosFirebase || [];
                    const comentariosFirebaseFormatados = comentariosFirebase.map(fbComment => ({
                        autor: fbComment.perfilNome || "Usuário", 
                        conteudo: fbComment.conteudo, 
                        id: fbComment.id,
                        avatarPath: fbComment.perfilImagemUrl || `https://ui-avatars.com/api/?name=${(fbComment.perfilNome || "U").replace(/\s/g, "+")}`,
                        nota: fbComment.avaliacaoNota,
                        data: fbComment.dataAvaliacao?.toDate().toISOString() || new Date().toISOString(),
                        userId: fbComment.userId
                    }));

                    const comentariosTMDb = dataComentariosTMDb?.results || [];
                    const comentariosTMDbFormatados = comentariosTMDb.map(review => {
                        const autor = review.author || "Usuário";
                        const avatarPath = review.author_details?.avatar_path 
                          ? (review.author_details.avatar_path.startsWith('/') ? `https://image.tmdb.org/t/p/w45${review.author_details.avatar_path}` : review.author_details.avatar_path)
                          : `https://ui-avatars.com/api/?name=${autor.replace(/\s/g, "+")}`;
                        
                        return {
                            autor: autor,
                            conteudo: review.content,
                            id: review.id,
                            avatarPath: avatarPath,
                            nota: review.author_details?.rating,
                            data: review.created_at,
                            userId: null 
                        };
                    });
                    
                    const comentariosJuntos = [...comentariosFirebaseFormatados, ...comentariosTMDbFormatados];
                    comentariosJuntos.sort((a, b) => new Date(b.data) - new Date(a.data));
                    
                    setComentarios(comentariosJuntos); 
                    setFilme(dataFilme);

                } catch (error) {
                    console.error("ERRO CRÍTICO ao buscar dados:", error);
                    setComentarios([]); 
                    setFilme(null);
                } finally {
                    setIsLoading(false); 
                }
            } else {
                console.log("ID ou Tipo não encontrado na URL.");
                setIsLoading(false);
            }
        };
        
        buscarDados();
    }, [id, tipo, currentUser]); 

    if (isLoading) {
        return (
            <div className="filme-comentario-page"> 
                <NavBar />
                <p style={{ color: 'white', textAlign: 'center', marginTop: '20px' }}>
                    Carregando...
                </p>
            </div>
        );
    }

    if (!filme) {
        return (
             <div className="filme-comentario-page">
                <NavBar />
                <p style={{ color: 'white', textAlign: 'center', marginTop: '20px' }}>
                    Filme não encontrado.
                </p>
            </div>
        );
    }

    const nota_avaliacao = filme.nota_avaliacao;
    const descricaoFilme = filme.sinopse;

    const HeaderDoFilme = () => (
      <div className='comentario-header-detalhes'>
        {filme && <img src={filme.fotoThumbnail} alt={`Pôster de ${filme.titulo}`} className='comentario-header-poster' />}
        <div className='comentario-header-info'>
          <div className='header-titulo-e-nota'>
            {filme && <h1 className='comentario-header-titulo'>{filme.titulo}</h1>}
            <div className='info-avaliacao-Pagecompleto'>
              <strong className='avaliação-texto-Pagecompleto'>
                <span> <FaStar className='estrela-pagecompleto' /> {nota_avaliacao ? nota_avaliacao.toFixed(1) : '0'}</span>
                <span className='barra-dez'>/10</span>
              </strong>
            </div>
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
        <div className="filme-comentario-page">
            <NavBar  className='Navbar'/>
            <div className='all-container-Pagecompleto'>
              <HeaderDoFilme />
              <div className="comentario-container-Pagecompleto">
                  <strong className='avalicao-Pagecompleto'>Avaliações</strong>
                  <span style={{marginTop: '10px'}}>Nenhum comentário para este título ainda.</span>
              </div>
            </div>
        </div>
      );
    }

return (
      <div className="filme-comentario-page"> 
        <NavBar  className="Navbar"/>
        <div className='all-container-Pagecompleto'>
          <HeaderDoFilme />
          
          <div className="comentario-container-Pagecompleto">
              <strong className='avalicao-Pagecompleto'>Avaliações</strong>
              
              <div className='lista-comentarios-Pagecompleto'>
                
                {comentarios.map((comentario) => {
                  const autor = comentario.autor;
                  const conteudo = comentario.conteudo;
                  const notaDadaPeloUsuario = comentario.nota;
                  const dataCriacao = new Date(comentario.data).toLocaleDateString('pt-BR');
                  const avatarPath = comentario.avatarPath;
                  
                  const userId = comentario.userId; 

                  const isMyOwnComment = currentUser && (userId === currentUser.uid);
                  console.log("VERIFICANDO COMENTÁRIO:", {
                      Autor: autor,
                      UserID_do_Comentário: userId,
                      UserID_Logado: currentUser ? currentUser.uid : "NINGUÉM LOGADO",
                      É_O_Meu_Comentário: isMyOwnComment
                  });

                  const CommentCard = (
                    <div className='comentario-Pagecompleto' style={{ cursor: isMyOwnComment ? 'pointer' : 'default' }}>
                      <div className="comentario-header-Pagecompleto">
                        <img src={avatarPath} className='foto-avatar-comentario-Pagecompleto' alt={`avatar de ${autor}`} />
                        <strong>{autor}</strong>
                        {notaDadaPeloUsuario > 0 && (
                          <span className='comentario-nota-usuario'>
                            <FaStar className='estrela-pagecompleto' /> {notaDadaPeloUsuario.toFixed(1)}
                          </span>
                        )}
                      </div>
                      <p className="comentario-texto-Pagecompleto">{conteudo}</p>
                      <div className='estrelas-Pagecompleto'>
                        <span className="comentario-data-Pagecompleto">Publicado em: {dataCriacao}</span>
                      </div>
                    </div>
                  );

                  if (isMyOwnComment) {
                    return (
                      <Link to={`/usuario/${userId}`} key={comentario.id} className="comentario-link">
                        {CommentCard}
                      </Link>
                    );
                  } 
                  else {
                    return (
                      <div key={comentario.id}>
                        {CommentCard}
                      </div>
                    );
                  }
                })}
              </div>
          </div>
        </div>
      </div>
    );
}

export default ComentariosCompleto;