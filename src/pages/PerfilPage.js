import React, { useEffect, useState } from 'react';
import { MinhaListaLocalService } from '../Services/MinhaListaService.js'; 
import FilmesServiceApi from '../Services/FilmesServiceApi.js'; 
import './PerfilPage.css';
import NavBar from '../Components/NavBar.js';
import Carrossel from '../Components/Carrossel.js';
import playlistRepository from '../Repositories/PlaylistRepository.js';
import { useAuth } from '../context/AuthContext.js';
import curtidasFilmeRepository from '../Repositories/CurtidasFilmeRepository.js';
import avaliacaoFilmeRepository from '../Repositories/AvaliacaoFilmeRepository.js';
import Rodape from '../Components/Rodape';

export default function PerfilPage() {

  const { currentUser } = useAuth ();

  const [usuario, setUsuario] = useState(null);
  const [series, setSeries] = useState([]);
  const [filmes, setFilmes] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loading = async () => {
      const perfilLogado = JSON.parse(localStorage.getItem('perfilLogado'));
      
      const filmesDoPerfilResult = await playlistRepository.getFilmesByPerfil(perfilLogado, currentUser);

      const filmesDoPerfil = await filmesDoPerfilResult.map(result => result.filme).values().toArray();
      console.log('filmesDoPerfil');
      console.log(filmesDoPerfil);

      const playlistsUsuario = await playlistRepository.getPlaylistsByUser(currentUser);
      console.log('perfils/playlist');
      console.log(playlistsUsuario);

      const filmesCurtidos = await curtidasFilmeRepository.getFilmesCurtidosByUser(currentUser);
      console.log('filmesCurtidos');
      console.log(filmesCurtidos);

      const filmesCurtidosPerfil = await curtidasFilmeRepository.getFilmesCurtidosByUserPerfil(currentUser, perfilLogado);
      console.log('filmesCurtidos/perfil');
      console.log(filmesCurtidosPerfil);

      const filmesAvaliados = await avaliacaoFilmeRepository.getAvaliacoesByUser(currentUser);
      console.log('filmesAvaliados');
      console.log(filmesAvaliados);

    };

    loading();
    
  }, [currentUser]);
  

  useEffect(() => {
    const carregarPerfil = async () => {
      try {
        const listaDeIds = MinhaListaLocalService.getLista();
        const idsFilmes = listaDeIds.filter(item => item.tipo === 'movie');
        const idsSeries = listaDeIds.filter(item => item.tipo === 'tv');

        const promessasFilmes = idsFilmes.map(item =>
          FilmesServiceApi.getById(item.id, item.tipo)
        );
        const promessasSeries = idsSeries.map(item =>
          FilmesServiceApi.getById(item.id, item.tipo)
        );

        const filmesResolvidos = await Promise.all(promessasFilmes);
        const seriesResolvidas = await Promise.all(promessasSeries);

        setFilmes(filmesResolvidos.filter(Boolean));
        setSeries(seriesResolvidas.filter(Boolean));

      } catch (error) {
          console.error("Erro ao buscar detalhes da lista local:", error);
      }
      setLoading(false);
    };

    carregarPerfil();
    
  }, []);


  if (loading) return <p>Carregando perfil...</p>;

  return (
    <div className="perfil-page">
      <NavBar/>
      <div className='card-carrosel'>
        <Carrossel listadeFilmes={series} descricao="Minhas séries favoritas" expandido={true}/>
        <Carrossel listadeFilmes={filmes} descricao="Meus filmes"  expandido={true}/>
      </div>
       <Rodape />
    </div>
  );
}