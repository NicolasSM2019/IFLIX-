import React, { use, useEffect, useState } from 'react';
import './UsuarioPage.css';
import NavBar from '../Components/NavBar.js';
import Carrossel from '../Components/Carrossel.js';
import playlistRepository from '../Repositories/PlaylistRepository.js';
import curtidasFilmeRepository from '../Repositories/CurtidasFilmeRepository.js';
import Rodape from '../Components/Rodape';
import usuarioRepository from '../Repositories/UsuarioRepository.js';
import { useParams } from 'react-router-dom';

export default function UsuarioPage() {

  const { id } = useParams();
  const [usuarioVisitado, setUsuarioVisitado] = useState(null); 
  const [filmesPerfis, setFilmesPerfis] = useState([]);
  const [serieperfis, setSeriePerfis] = useState([]); 
  const [curtidosPerfis, setCurtidosPerfis] = useState([]);
  const [loading, setLoading] = useState(true);
  

  useEffect(() => {
    const carregarDadosDoUsuario = async () => {
      if (!id) { 
          setLoading(false);
          return;
      }
      
      setLoading(true);
      try {
        const resultUsuario = await usuarioRepository.findUsuario(id);
        if (!resultUsuario) {
          console.log("Usuário não encontrado");
          setLoading(false);
          return; 
        }

        console.log(resultUsuario);
        setUsuarioVisitado(resultUsuario);
        
        const perfisDoUsuario = await usuarioRepository.getPerfisByUser(resultUsuario); 

        const carrosselPlaylist = await Promise.all(
          perfisDoUsuario.map(async (perfil) => {
            const filmesDoPerfil = await playlistRepository.getFilmesByPerfil(perfil, resultUsuario); 
            return {
              perfil: perfil.nome,
              filmes: filmesDoPerfil.map(item => item.filme)
            };
          })
        );
        
        const filmesParaState = carrosselPlaylist.map(p => ({
            perfil: p.perfil,
            filmes: p.filmes.filter(f => f.tipo === 'movie')
        }));
        const seriesParaState = carrosselPlaylist.map(p => ({
            perfil: p.perfil,
            filmes: p.filmes.filter(f => f.tipo === 'tv')
        }));
        
        setFilmesPerfis(filmesParaState); 
        setSeriePerfis(seriesParaState); 

        const carrosselCurtidos = await Promise.all(
          perfisDoUsuario.map(async (perfil) => {
            const filmesDoPerfil = await curtidasFilmeRepository.getFilmesCurtidosByUserPerfil(resultUsuario, perfil);
            return {
              perfil: perfil.nome,
              filmes: filmesDoPerfil.map(item => item.filme) 
            };
          })
        );

        console.log(carrosselCurtidos);
        setCurtidosPerfis(carrosselCurtidos);

      } catch (error) {
        console.error("Erro ao carregar dados do perfil (VERIFIQUE AS REGRAS DO FIREBASE):", error);
      } finally {
        setLoading(false); 
      }
    };

    carregarDadosDoUsuario();
  }, [id]); 
  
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
      <div className="perfil-titulo-usuario">
      </div>
      <div className='card-carrosel'>
        {
          filmesPerfis.map((c, index) => (
            c.filmes.length > 0 && <Carrossel key={index} listadeFilmes={c.filmes} descricao={ `Filmes do : ${c.perfil}`}  />
          ))
        }
        {
          serieperfis.map((c2, index) => (
            c2.filmes.length > 0 && <Carrossel key={index} listadeFilmes={c2.filmes} descricao={`Serie do : ${c2.perfil}`} />
          ))
        }

        
      </div>
       <Rodape />
    </div>
  );
}