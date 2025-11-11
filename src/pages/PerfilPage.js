import React, { useEffect, useState } from 'react';
import './PerfilPage.css';
import NavBar from '../Components/NavBar.js';
import Carrossel from '../Components/Carrossel.js';
import playlistRepository from '../Repositories/PlaylistRepository.js';
import { useAuth } from '../context/AuthContext.js';
import curtidasFilmeRepository from '../Repositories/CurtidasFilmeRepository.js';
import avaliacaoFilmeRepository from '../Repositories/AvaliacaoFilmeRepository.js';
import Rodape from '../Components/Rodape';

export default function PerfilPage() {

  const { currentUser } = useAuth();

  const [series, setSeries] = useState([]);
  const [filmes, setFilmes] = useState([]);
  const [loading, setLoading] = useState(true);

  const [filmesCurtidos,setFilmesCurtidos] = useState([]);

  useEffect(() => {
    const carregarDadosDoFirebase = async () => {
      
      if (!currentUser) {
        setLoading(false);
        return; 
      }
      
      setLoading(true);
      try {
        const perfilLogado = JSON.parse(localStorage.getItem('perfilLogado'));
        

        const filmesDoPerfilResult = await playlistRepository.getFilmesByPerfil(perfilLogado, currentUser);
        const todosOsItens = filmesDoPerfilResult.map(item => item.filme);
        
        const seriesData = todosOsItens.filter(item => 
          item.media_type === 'tv' || item.tipo === 'tv'
        );
        const filmesData = todosOsItens.filter(item => 
          item.media_type === 'movie' || item.tipo === 'movie'
        );
        setSeries(seriesData);
        setFilmes(filmesData);

        const curtidosData = await curtidasFilmeRepository.getFilmesCurtidosByUserPerfil(currentUser, perfilLogado);
        setFilmesCurtidos(curtidosData);

      } catch (error) {
        console.error("Erro ao carregar dados do perfil:", error);
        setSeries([]); 
        setFilmes([]);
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
        <p style={{ color: 'white', textAlign: 'center' }}>Carregando perfil...</p>
      </>
    );
  }

  return (
<div className="perfil-page">
      <NavBar/>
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
      </div>
       <Rodape />
    </div>
  );
}