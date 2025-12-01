import React, { useEffect, useState } from 'react';
import NavBar from '../Components/NavBar';
import Rodape from '../Components/Rodape';
import avaliacaoFilmeRepository from '../Repositories/AvaliacaoFilmeRepository';
import usuarioRepository from '../Repositories/UsuarioRepository';
import { Link } from 'react-router-dom';
import './TodosComentarios.css'; 

function TodosComentariosPage() {
  const [comentarios, setComentarios] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const carregarComentarios = async () => {
      setLoading(true);
      try {
        console.log("Iniciando busca de todos os comentários...");
        
        const dadosComentarios = await avaliacaoFilmeRepository.getAllAvaliacoes();
        
        if (!dadosComentarios || dadosComentarios.length === 0) {
            console.log("Nenhum comentário encontrado no Firebase.");
            setComentarios([]);
            setLoading(false);
            return;
        }

        console.log(`Encontrados ${dadosComentarios.length} comentários. Buscando XP...`);

        const comentariosComXP = await Promise.all(
            dadosComentarios.map(async (comentario) => {
                let xpDoAutor = 0;
                try {
                    if (comentario.userId) {
                        const userDoc = await usuarioRepository.findUsuario(comentario.userId);
                        if (userDoc) {
                            xpDoAutor = userDoc.pontos || 0;
                        }
                    }
                } catch (err) {
                    console.warn(`Erro ao buscar XP do usuário ${comentario.userId}`, err);
                }
                
                return { ...comentario, autorXP: xpDoAutor };
            })
        );

        setComentarios(comentariosComXP);
        console.log("Comentários com XP carregados com sucesso!");

      } catch (error) {
        console.error("Erro CRÍTICO ao carregar feed:", error);
      } finally {
        setLoading(false);
      }
    };
    carregarComentarios();
  }, []);

  return (
    <div className="feed-page">
      <NavBar />
      
      <div className="feed-container">
        <h1 className="feed-titulo">O que estão comentando</h1>

        {loading ? (
           <p className="feed-loading">Carregando comentários...</p>
        ) : comentarios.length === 0 ? (
           <p className="feed-loading">Ainda não há comentários na comunidade.</p>
        ) : (
           <div className="feed-grid">
              {comentarios.map((comentario) => {
                 const autor = comentario.perfilNome || "Usuário";
                 const avatarPath = comentario.perfilImagemUrl || `https://ui-avatars.com/api/?name=${autor.replace(/\s/g, "+")}&background=random`;
                 
                 let data = "";
                 if (comentario.dataAvaliacao && comentario.dataAvaliacao.toDate) {
                    data = new Date(comentario.dataAvaliacao.toDate()).toLocaleDateString('pt-BR');
                 }
                 
                 const tipo = comentario.tipo || 'movie'; 
                 const idFilme = comentario.filmeId;

                 return (
                   <div key={comentario.id} className="feed-card">
                      <div className="feed-card-header">
                         <div className="feed-user-info">
                            <img src={avatarPath} alt={autor} className="feed-avatar"/>
                            
                            <div className="feed-nomes">
                                <Link to={`/usuario/${comentario.userId}`} className="feed-autor-link">
                                   <strong>{autor}</strong>
                                </Link>
                                <span className="feed-data">{data}</span>
                            </div>
                         </div>

                         <div className="feed-xp" style={{ color: '#ffd700', fontWeight: 'bold', fontSize: '0.9rem' }}>
                             ⭐ {comentario.autorXP || 0} XP
                         </div>

                      </div>

                      <div className="feed-card-body">
                         <p>"{comentario.conteudo}"</p>
                      </div>
                      
                      <div className="feed-card-footer">
                          {idFilme ? (
                              <Link to={`/filme/${tipo}/${idFilme}`} className="feed-link-filme">
                                 Ver filme
                              </Link>
                          ) : (
                              <span style={{color: '#666', fontSize: '0.8rem'}}>Filme indisponível</span>
                          )}
                      </div>
                   </div>
                 );
              })}
           </div>
        )}
      </div>

      <Rodape />
    </div>
  );
}

export default TodosComentariosPage;