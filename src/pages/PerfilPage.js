import React, { useEffect, useState } from 'react';
import PlaylistService from '../Services/PlaylistService.js';
import { accountsMock } from '../Services/AccountMock.js';
import './PerfilPage.css';
import NavBar from '../Components/NavBar.js';
import Carrossel from '../Components/Carrossel.js';
import playlistRepository from '../Repositories/PlaylistRepository.js';
import { useAuth } from '../context/AuthContext.js';
import curtidasFilmeRepository from '../Repositories/CurtidasFilmeRepository.js';

export default function PerfilPage() {

  const { currentUser } = useAuth ();

  const [usuario, setUsuario] = useState(null);
  const [playlist, setPlaylist] = useState([]);
  const [series, setSeries] = useState([]);
  const [filmes, setFilmes] = useState([]);
  //const [loading, setLoading] = useState(true);

  useEffect(() => {
    const usuarioLogado = JSON.parse(localStorage.getItem('usuarioLogado'));
    if (usuarioLogado) {
      setUsuario(usuarioLogado);
      const account = accountsMock?.find(acc => acc.usuarioId === usuarioLogado.id);
      if (account) {
        setPlaylist(PlaylistService.getPlaylistByAccount(account.id));
        setSeries(PlaylistService.getPlaylistByAccount(account.id, "series"));
        setFilmes(PlaylistService.getPlaylistByAccount(account.id, "filmes"));
      }
    }
    //setLoading(false);
  }, [currentUser]);

  useEffect(() => {
    const loading = async () => {
      const perfilLogado = JSON.parse(localStorage.getItem('perfilLogado'));
      
      const filmesDoPerfil = await playlistRepository.getFilmesByPerfil(perfilLogado.id, currentUser.uid);
      console.log(filmesDoPerfil);

      const todosPerfis = await playlistRepository.getPlaylistsByUser(currentUser.uid);
      console.log(todosPerfis);

      const filmesCurtidos = await curtidasFilmeRepository.getFilmesCurtidosByUser(currentUser);
      console.log(filmesCurtidos);

      const filmesCurtidosPerfil = await curtidasFilmeRepository.getFilmesCurtidosByUserPerfil(currentUser, perfilLogado);
      console.log(filmesCurtidosPerfil);


    };

    loading();
    
  }, [currentUser]);

  if (!usuario) return <p>Carregando usuário...</p>;

  return (
    <div className="perfil-page">
      <NavBar/>
    
      
      <div className='card-carrosel'>
        <Carrossel listadeFilmes={playlist} descricao="Minha playlist" expandido={true}/>
        <Carrossel listadeFilmes={series} descricao="Minhas séries favoritas" expandido={true}/>
        <Carrossel listadeFilmes={filmes} descricao="Meus filmes"  expandido={true}/>
      </div>
    </div>
  );
}
