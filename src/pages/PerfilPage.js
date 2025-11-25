import React, { useEffect, useState } from 'react';
import './PerfilPage.css';
import NavBar from '../Components/NavBar.js';
import Carrossel from '../Components/Carrossel.js';
import playlistRepository from '../Repositories/PlaylistRepository.js';
import { useAuth } from '../context/AuthContext.js';
import curtidasFilmeRepository from '../Repositories/CurtidasFilmeRepository.js';
import Rodape from '../Components/Rodape';
import { Link } from 'react-router-dom';

export default function PerfilPage() {

  const { currentUser } = useAuth();

  const [series, setSeries] = useState([]);
  const [filmes, setFilmes] = useState([]);
  const [filmesCurtidos, setFilmesCurtidos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [perfilAtual, setPerfilAtual] = useState(null);

  useEffect(() => {
    const carregarDadosDoFirebase = async () => {
      
      if (!currentUser) {
        setLoading(false);
        return; 
      }
      
      setLoading(true);
      try {
        const perfilLogado = JSON.parse(localStorage.getItem('perfilLogado'));
        
        if (!perfilLogado) {
             console.log("Nenhum perfil selecionado.");
             setLoading(false);
             return;
        }
        setPerfilAtual(perfilLogado);

        const [filmesDoPerfilResult, curtidosData] = await Promise.all([
            playlistRepository.getFilmesByPerfil(currentUser, perfilLogado), 
            curtidasFilmeRepository.getFilmesCurtidosByUserPerfil(currentUser, perfilLogado)
        ]);
        
        const todosOsItens = filmesDoPerfilResult.map(item => item.filme);
        
        const seriesData = todosOsItens.filter(item => 
          item && (item.media_type === 'tv' || item.tipo === 'tv')
        );
        const filmesData = todosOsItens.filter(item => 
          item && (item.media_type === 'movie' || item.tipo === 'movie')
        );
        
        setSeries(seriesData);
        setFilmes(filmesData);

        setFilmesCurtidos(curtidosData || []); 

      } catch (error) {
        console.error("Erro ao carregar dados do perfil:", error);
        setSeries([]); 
        setFilmes([]);
        setFilmesCurtidos([]);
      } finally {
        setLoading(false); 
      }
    };

    carregarDadosDoFirebase();
    
  }, [currentUser]); 
  
  if (loading) {
    return (
      <>
        <NavBar />
        <p style={{ color: 'white', textAlign: 'center', marginTop: '50px' }}>Carregando perfil...</p>
      </>
    );
  }

  const nomeExibir = perfilAtual?.nome || currentUser?.displayName || "Usuário";
  const fotoExibir = perfilAtual?.imagePath || 
                     `https://ui-avatars.com/api/?name=${nomeExibir.replace(/\s/g, "+")}&background=E50914&color=fff`;

  return (
    <div className="perfil-page">
      <NavBar className="NavBar"/>

      <div className="perfilPage-titulo" style={{ 
        
      }}>
        <img 
        className='perfil-foto-UsuarioPage'
            src={fotoExibir} 
            alt={nomeExibir}
            style={{color: 'white' }}
            onError={(e) => {
              e.target.onerror = null; 
              e.target.src = `https://ui-avatars.com/api/?name=${nomeExibir.replace(/\s/g, "+")}&background=E50914&color=fff`;
            }}
        />
        <div className='perfil-nome-detalhes'>  
        <h1 style={{color: 'white'}}>{nomeExibir}</h1>
        <Link className='link-comentarios' to="/comunidade" > Comunidade Filmes</Link>
        </div>
      </div>

      <div className='card-carrosel'>
        {(series.length > 0) && (
          <Carrossel 
            listadeFilmes={series} 
            descricao="Minhas séries favoritas" 
            expandido={true}
          />
        )}
        {(filmes.length > 0) && (
          <Carrossel 
            listadeFilmes={filmes} 
            descricao="Meus filmes"  
            expandido={true} 
          />
        )}
        {(filmesCurtidos.length > 0) && (
          <Carrossel 
            listadeFilmes={filmesCurtidos} 
            descricao="Filmes Curtidos"  
            expandido={true} 
          />
        )}

        {!loading && series.length === 0 && filmes.length === 0 && filmesCurtidos.length === 0 && (
            <p style={{ color: '#999', textAlign: 'center', marginTop: '20px' }}>
                Você ainda não salvou nada na sua lista.
            </p>
        )}
      </div>
       <Rodape />
    </div>
  );
}