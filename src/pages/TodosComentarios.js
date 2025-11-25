import React, { useEffect, useState } from 'react';
import NavBar from '../Components/NavBar';
import Rodape from '../Components/Rodape';
import avaliacaoFilmeRepository from '../Repositories/AvaliacaoFilmeRepository';
import { FaStar } from "react-icons/fa";
import { Link } from 'react-router-dom';
import './TodosComentarios.css'; 

function TodosComentariosPage() {
  const [comentarios, setComentarios] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const carregarComentarios = async () => {
      setLoading(true);
      try {
        const dados = await avaliacaoFilmeRepository.getAllAvaliacoes();
        setComentarios(dados);
      } catch (error) {
        console.error("Erro ao carregar feed:", error);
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
        ) : (
           <div className="feed-grid">
              {comentarios.map((comentario) => {
                 const autor = comentario.perfilNome || "Usuário";
                 const avatarPath = comentario.perfilImagemUrl || `https://ui-avatars.com/api/?name=${autor}&background=random`;
                 const data = comentario.dataAvaliacao ? new Date(comentario.dataAvaliacao.toDate()).toLocaleDateString('pt-BR') : "";
                 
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

                         {comentario.avaliacaoNota > 0 && (
                           <div className="feed-nota">
                             <FaStar color="#f5c518" /> {comentario.avaliacaoNota}
                           </div>
                         )}
                      </div>

                      <div className="feed-card-body">
                         <p>"{comentario.conteudo}"</p>
                      </div>
                      
                      <div className="feed-card-footer">
                          <Link to={`/filme/movie/${comentario.filmeId}`} className="feed-link-filme">
                             Ver filme
                          </Link>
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