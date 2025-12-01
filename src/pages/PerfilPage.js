import React, { useEffect, useState } from 'react';
import './PerfilPage.css'; 
import NavBar from '../Components/NavBar.js';
import Carrossel from '../Components/Carrossel.js';
import playlistRepository from '../Repositories/PlaylistRepository.js';
import { useAuth } from '../context/AuthContext.js';
import curtidasFilmeRepository from '../Repositories/CurtidasFilmeRepository.js';
import Rodape from '../Components/Rodape';
import { Link } from 'react-router-dom';
import { FaUsers } from 'react-icons/fa'; 
// 1. IMPORTE O REPOSITÓRIO DE USUÁRIO
import usuarioRepository from '../Repositories/UsuarioRepository'; 

export default function PerfilPage() {

  const { currentUser } = useAuth();

  const [series, setSeries] = useState([]);
  const [filmes, setFilmes] = useState([]);
  const [filmesCurtidos, setFilmesCurtidos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [perfilAtual, setPerfilAtual] = useState(null);
  
  // 2. NOVO ESTADO PARA PONTOS
  const [pontos, setPontos] = useState(0);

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
             setLoading(false);
             return;
        }
        setPerfilAtual(perfilLogado);

        // 3. BUSCAR OS PONTOS DO USUÁRIO
        // Buscamos os dados completos do usuário no banco para pegar o campo 'pontos'
        const dadosUsuario = await usuarioRepository.findUsuario(currentUser.uid);
        if (dadosUsuario) {
            setPontos(dadosUsuario.pontos || 0);
        }

        // Buscas de filmes e curtidas (Mantido igual)
        const [filmesDoPerfilResult, curtidosData] = await Promise.all([
            playlistRepository.getFilmesByPerfil(perfilLogado, currentUser), 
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
        <div className="loading-container">
            <div className="spinner"></div>
        </div>
      </>
    );
  }

  const nomeExibir = perfilAtual?.nome || currentUser?.displayName || "Usuário";
  const fotoExibir = perfilAtual?.imagePath || 
                     `https://ui-avatars.com/api/?name=${nomeExibir.replace(/\s/g, "+")}&background=E50914&color=fff`;

  return (
    <div className="perfil-page">
      <NavBar className="NavBar"/>

      {/* --- CABEÇALHO DO PERFIL --- */}
      <div className="perfil-header-container">
        <div className="perfil-info-wrapper">
            <img 
                className='perfil-foto-principal'
                src={fotoExibir} 
                alt={nomeExibir}
                onError={(e) => {
                  e.target.onerror = null; 
                  e.target.src = `https://ui-avatars.com/api/?name=${nomeExibir.replace(/\s/g, "+")}&background=E50914&color=fff`;
                }}
            />
            <div className='perfil-detalhes'>  
                {/* 4. ADICIONEI OS PONTOS AO LADO DO NOME */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '15px', flexWrap: 'wrap' }}>
                    <h1 className="perfil-nome-grande">{nomeExibir}</h1>
                    
                    <span style={{ 
                        color: '#ffd700', 
                        fontSize: '1.5rem', 
                        fontWeight: 'bold',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '5px'
                    }}>
                        ⭐ {pontos} XP
                    </span>
                </div>

                <span className="perfil-status">Membro do CineClube</span>
            </div>
        </div>

        <Link className='botao-comunidade' to="/comunidade">
            <FaUsers size={20} />
            <span>Comunidade</span>
        </Link>
      </div>
      {/* --- FIM DO CABEÇALHO --- */}

      <div className='card-carrosel'>
        {(series.length > 0) && (
          <Carrossel 
            listadeFilmes={series} 
            descricao="Minhas Séries Favoritas" 
            expandido={true}
          />
        )}
        {(filmes.length > 0) && (
          <Carrossel 
            listadeFilmes={filmes} 
            descricao="Meus Filmes"  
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
            <div className="empty-state">
                <p>Você ainda não salvou nada na sua lista.</p>
                <Link to="/home" className="botao-explorar">Explorar Filmes</Link>
            </div>
        )}
      </div>
       <Rodape />
    </div>
  );
}