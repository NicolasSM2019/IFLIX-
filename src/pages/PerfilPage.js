import React, { useEffect, useState } from 'react';
import { MinhaListaLocalService } from '../Services/MinhaListaService.js'; 
import FilmesServiceApi from '../Services/FilmesServiceApi.js'; 
import './PerfilPage.css';
import NavBar from '../Components/NavBar.js';
import Carrossel from '../Components/Carrossel.js';

export default function PerfilPage() {
  const [usuario, setUsuario] = useState(null);
  const [series, setSeries] = useState([]);
  const [filmes, setFilmes] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    
    const carregarPerfil = async () => {
      setLoading(true);
      
      const usuarioLogado = JSON.parse(localStorage.getItem('usuarioLogado'));
      if (usuarioLogado) {
        setUsuario(usuarioLogado);
      }
      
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
  if (!usuario) return <p>Carregando usuário...</p>; 

  return (
    <div className="perfil-page">
      <NavBar/>
      <div className='card-carrosel'>
        <Carrossel listadeFilmes={series} descricao="Minhas séries favoritas" expandido={true}/>
        <Carrossel listadeFilmes={filmes} descricao="Meus filmes"  expandido={true}/>
      </div>
    </div>
  );
}