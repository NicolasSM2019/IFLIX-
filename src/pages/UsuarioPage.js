import React, { useEffect, useState } from 'react';
import './UsuarioPage.css';
import NavBar from '../Components/NavBar.js';
import Carrossel from '../Components/Carrossel.js';
import playlistRepository from '../Repositories/PlaylistRepository.js';
import curtidasFilmeRepository from '../Repositories/CurtidasFilmeRepository.js';
import Rodape from '../Components/Rodape';
import usuarioRepository from '../Repositories/UsuarioRepository.js';
import { useParams, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function UsuarioPage() {

  const { id } = useParams();
  const { currentUser } = useAuth(); 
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
            const filmesDoPerfil = await playlistRepository.getFilmesByPerfil(resultUsuario, perfil); 
            return {
              perfil: perfil.nome,
              filmes: filmesDoPerfil.map(item => item.filme) // Correto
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
              filmes: filmesDoPerfil 
            };
          })
        );

        console.log("Curtidos:", carrosselCurtidos);
        setCurtidosPerfis(carrosselCurtidos);

      } catch (error) {
        console.error("Erro ao carregar dados:", error);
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

  if (!usuarioVisitado) {
      return (
        <>
          <NavBar />
          <p style={{ color: 'white', textAlign: 'center' }}>Usuário não encontrado.</p>
        </>
      );
  }

  const nomeExibir = usuarioVisitado.nome || usuarioVisitado.nomeCompleto || "Usuário";
  const fotoExibir = usuarioVisitado.foto || usuarioVisitado.photoURL || `https://ui-avatars.com/api/?name=${nomeExibir.replace(/\s/g, "+")}&background=E50914&color=fff`;

  return (
    <div className="perfil-pageUsuario">
      <NavBar/>
      <div className="perfil-titulo-Usuario">
        
      </div>
       
       <div className='card-perfilUsuario'>
          <img src={fotoExibir} 
            className="perfil-foto-UsuarioPage" 
            alt={`Foto de ${nomeExibir}`}
            onError={(e) => {
              e.target.onerror = null; 
              e.target.src = `https://ui-avatars.com/api/?name=${nomeExibir.replace(/\s/g, "+")}&background=E50914&color=fff`;
            }} />

          <div className='nome-pageUsuario'>  
            <strong>{nomeExibir} 
                <div style={{ color: '#ffd700', fontWeight: 'bold', fontSize: '1.2rem', marginTop: '5px' }}>
           ⭐ {usuarioVisitado.pontos || 0} XP
           </div>
            </strong>
            
         
            <div className='editar-UsuarioPage'>
                <Link className='todos-detalhes' to="/comunidade"  > 
                    <span  >Comunidade</span>
                </Link>
            </div>
          </div>
       </div>
            
      <div className='card-carrosel-Usuario'>
        {
          filmesPerfis.map((c, index) => (
            c.filmes.length > 0 && <Carrossel key={`filmes-${index}`} listadeFilmes={c.filmes} descricao={ `Filmes de : ${c.perfil}`}  />
          ))
        }
        {
          serieperfis.map((c2, index) => (
            c2.filmes.length > 0 && <Carrossel key={`series-${index}`} listadeFilmes={c2.filmes} descricao={`Séries de : ${c2.perfil}`} />
          ))
        }
        {
          curtidosPerfis.map((c3, index) => (
            c3.filmes.length > 0 && <Carrossel key={`curtidos-${index}`} listadeFilmes={c3.filmes} descricao={`Curtidas de : ${c3.perfil}`} />
          ))
        }
      </div>
       <Rodape />
    </div>
  );
}