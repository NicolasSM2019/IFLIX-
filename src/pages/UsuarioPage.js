import React, { useEffect, useState } from 'react';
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
  const [perfil, setPerfil] = useState(null);   
  const [series, setSeries] = useState([]);
  const [filmes, setFilmes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filmesCurtidos, setFilmesCurtidos] = useState([]);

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
        setUsuarioVisitado(resultUsuario);
        
        const perfilPrincipal = await usuarioRepository.getPerfilPrincipal(resultUsuario.uid); 
        if (!perfilPrincipal) {
            console.log("Perfil principal não encontrado");
            setLoading(false);
            return;
        }
        setPerfil(perfilPrincipal);

        const [filmesDoPerfilResult, curtidosData] = await Promise.all([
            playlistRepository.getFilmesByPerfil(perfilPrincipal, resultUsuario),
            curtidasFilmeRepository.getFilmesCurtidosByUserPerfil(resultUsuario, perfilPrincipal)
        ]);
        
        const todosOsItens = filmesDoPerfilResult.map(item => item.filme);
        
        setSeries(todosOsItens.filter(item => item.media_type === 'tv' || item.tipo === 'tv'));
        setFilmes(todosOsItens.filter(item => item.media_type === 'movie' || item.tipo === 'movie'));
        setFilmesCurtidos(curtidosData.map(item => item.filme)); 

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

  if (!usuarioVisitado || !perfil) {
     return (
      <>
        <NavBar />
        <p style={{ color: 'white', textAlign: 'center' }}>Usuário ou perfil não encontrado.</p>
      </>
    );
  }

  return (
    <div className="perfil-page">
      <NavBar/>
      <div className="perfil-titulo-usuario">
        <img 
            src={perfil.imagePath || `https://ui-avatars.com/api/?name=${perfil.nome.replace(/\s/g, "+")}&background=E50914&color=fff`} 
            className="perfil-foto" 
            alt={`Foto de ${perfil.nome}`}
        />
        <h1>{perfil.nome}</h1> 
      </div>
      <div className='card-carrosel'>
        {(series.length > 0) && (
          <Carrossel listadeFilmes={series} descricao="Séries Favoritas" expandido={true} />
        )}
        {(filmes.length > 0) && (
          <Carrossel listadeFilmes={filmes} descricao="Filmes Favoritos"  expandido={true} />
        )}
        {(filmesCurtidos.length > 0) && (
          <Carrossel listadeFilmes={filmesCurtidos} descricao="Filmes Curtidos"  expandido={true} />
        )}
        {(filmes.length === 0 && series.length === 0 && filmesCurtidos.length === 0) && (
          <p style={{ color: 'white', textAlign: 'center' }}>Este usuário ainda não salvou nada em suas listas.</p>
        )}
      </div>
       <Rodape />
    </div>
  );
}