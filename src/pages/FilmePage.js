import React, { useState, useEffect } from "react";
import "./FilmePage.css";
import { useParams } from "react-router-dom";
import FilmesServiceApi from "../Services/FilmesServiceApi";
// import { MinhaListaLocalService } from "../Services/MinhaListaService"; // <-- Não precisamos mais disso

import Banner from "../Components/FilmeBanner";
import Header from '../Components/FilmeHeader';
import ModeladorTrailer from '../Components/ModeladorTrailer';
import ComentariosContainer from '../Components/ComentariosContainer';
import Carrossel from "../Components/Carrossel";
import NotFound from "./NotFound";
import NavBar from "../Components/NavBar";
import "./FilmePage.css";

// 1. IMPORTS DO FIREBASE E REPOSITÓRIOS
import playlistRepository from "../Repositories/PlaylistRepository"; // <-- Você também vai precisar de um para a playlist
import { useAuth } from "../context/AuthContext";
import curtidasFilmeRepository from "../Repositories/CurtidasFilmeRepository"; // <-- AQUI
import avaliacaoFilmeRepository from "../Repositories/AvaliacaoFilmeRepository";
import Rodape from "../Components/Rodape";

function FilmePage() {

    const { currentUser } = useAuth();
    const { id, tipo } = useParams();
    const [trailerKey, setTrailerKey] = useState(null); 
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [filme, setFilme] = useState(null);
    const [carregando, setCarregando] = useState(true);

    const [similares, setSimilares] = useState([]);
    const [recomendacao, setRecomendacao] = useState([]);
    const [comentarios, setComentarios] = useState([]);

    // 2. NOVOS ESTADOS PARA O FIREBASE
    const [curtiu, setCurtiu] = useState(false);
    const [curtidaId, setCurtidaId] = useState(null); // <-- O ID que o wasCurtida retorna
    const [totalCurtidas, setTotalCurtidas] = useState(0);
    const [inPlaylist, setInPlaylist] = useState(false);
    const [playlistFilmeId, setPlaylistFilmeId] = useState(null); // <-- ID da playlist

    // UseEffect para buscar dados da API (Seu código original, sem mudanças)
    useEffect(() => {
        const fetchFilme = async () => {
            if (!id || !tipo) {
                setCarregando(false);
                return;
            }

            setCarregando(true);
            setComentarios([]);
            setFilme(null);
            setTrailerKey(null);

            try {
                const [dadosDoFilme, videoData, similaresData, recomendacaoData, comentariosData] = await Promise.all([
                    FilmesServiceApi.getById(id, tipo),
                    FilmesServiceApi.getVideoTraile(id, tipo),
                    FilmesServiceApi.getSimilar(id, tipo),
                    FilmesServiceApi.getRecomedado(id, tipo),
                    FilmesServiceApi.getComentarios(id, tipo)
                ]);

                setFilme(dadosDoFilme);
                const oficialTrailer = videoData.results.find(v => v.type === 'Trailer' && v.site === 'YouTube' && v.official);
                const anyTrailer = videoData.results.find(v => v.type === 'Trailer' && v.site === 'YouTube');

                setTrailerKey(oficialTrailer?.key || anyTrailer?.key || null);
                setSimilares(similaresData);
                setRecomendacao(recomendacaoData);
                setComentarios(comentariosData.results || []);

            } catch (error) {
                console.error("Erro ao buscar dados do filme:", error);
                setFilme(null); 
            } finally {
                setCarregando(false);
            }
        };

        fetchFilme();
    }, [id, tipo]);

    // 3. USEEFFECT PARA CARREGAR DADOS DO FIREBASE (Atualizado)
    useEffect(() => {
      const loadDados = async () => {
        // Se não houver usuário logado, redefinimos os estados
        if (!currentUser) {
            console.log("Usuário não logado.");
            setCurtiu(false);
            setCurtidaId(null);
            setInPlaylist(false);
            setPlaylistFilmeId(null);
            setTotalCurtidas(0); // <-- Zerar contagem se deslogado
            return;
        }

        const perfilLogado = JSON.parse(localStorage.getItem('perfilLogado'));
        console.log(`Carregando dados do Firebase para filme ${id} e usuário ${currentUser?.uid}`);
        
        const filmeId = Number(id);
        
        // --- CONEXÃO COM O REPOSITÓRIO DE CURTIDAS ---
        // (a) Pega a contagem total
        const curtidasCount = await curtidasFilmeRepository.getCurtidasByFilmeCount(filmeId);
        setTotalCurtidas(curtidasCount);
        console.log(`Total de curtidas: ${curtidasCount}`);

        // (b) Verifica se o usuário logado curtiu e pega o ID da curtida
        const idDaCurtida = await curtidasFilmeRepository.wasCurtida(filme, currentUser);
        setCurtiu(!!idDaCurtida); // !!(string) = true, !!(null) = false
        setCurtidaId(idDaCurtida); // Salva o ID (ou null) no estado
        console.log(`Usuário curtiu: ${!!idDaCurtida} (ID: ${idDaCurtida})`);
        
        // --- CONEXÃO COM O REPOSITÓRIO DE PLAYLIST ---
        // (Assumindo que seu playlistRepository funciona igual ao de curtidas)
        const idDaPlaylist = await playlistRepository.isInPlaylist(filme, perfilLogado, currentUser);
        setInPlaylist(!!idDaPlaylist);
        setPlaylistFilmeId(idDaPlaylist);
        console.log(`Está na playlist: ${!!idDaPlaylist} (ID: ${idDaPlaylist})`);

        // (Seu código original de avaliações)
        const comentariosAutorais = await avaliacaoFilmeRepository.getAvaliacoesByFilme(filmeId);
        console.log('Comentários autorais:', comentariosAutorais);
      };

      if(filme) { // Só executa quando os dados da API (filme) chegarem
        loadDados();
      }
    // Adicionamos currentUser como dependência
    }, [id, filme, currentUser]); 

    
    const headerOpenModal = () => {
       if (trailerKey) {    
        setIsModalOpen(true);
       } else {
        alert('Trailer não encontrado');
       }
    };

    // 4. HANDLERS (AÇÕES) ATUALIZADOS

    const handleAddFilmePlaylist = async () => {
      if (!currentUser) return alert("Você precisa estar logado.");
      if (inPlaylist) return; // Segurança: Não adiciona se já estiver

      const perfilLogado = JSON.parse(localStorage.getItem('perfilLogado'));
      const novoId = await playlistRepository.addFilmePlaylist(filme, perfilLogado, currentUser);
      
      if (novoId) {
        setInPlaylist(true);
        setPlaylistFilmeId(novoId);
      }
          };

     const handleRemoveFilmePlaylist = async () => {
       if (!playlistFilmeId) return; // Segurança: Não remove se não tiver ID

       await playlistRepository.removeFilmePlaylist(playlistFilmeId); // Passa o ID
       
       setInPlaylist(false);
       setPlaylistFilmeId(null);
     };

    const handleCurtirFilme = async () => {
      if (!currentUser) return alert("Você precisa estar logado.");
      if (curtiu) return; // Segurança: Não curte se já curtiu

      const perfilLogado = JSON.parse(localStorage.getItem('perfilLogado'));
      // A função addCurtida não retorna o ID, então não precisamos salvar
      await curtidasFilmeRepository.addCurtida(filme, perfilLogado, currentUser);
      
      // Precisamos recarregar o ID da curtida para poder removê-la depois
      const novoId = await curtidasFilmeRepository.wasCurtida(filme, currentUser);

      setCurtiu(true);
      setCurtidaId(novoId);
      setTotalCurtidas(totalCurtidas + 1); // Atualiza a contagem na tela
    };

     const handleRemoverCurtidaFilme = async () => {
       if (!curtidaId) return; // Segurança: Não remove se não tiver ID

       await curtidasFilmeRepository.removeCurtida(curtidaId); // Passa o ID
       
       setCurtiu(false);
       setCurtidaId(null);
       setTotalCurtidas(totalCurtidas - 1); // Atualiza a contagem na tela
     };

    const handleCloseModal = () => {
        setIsModalOpen(false);
    };

    if (carregando) {
        return (
            <>
                <NavBar />
            </>
        );
    }

    if (!filme) {
        return <NotFound />;
    }

    return (
        <div className="Filme">
            <div className="Navbar">
                <NavBar />
            </div>
            <div className="PaidetodosFilme">
                <div className="divFilmeBanner">
                    <Banner filme={filme} />
                </div>
                <div className="infos">
                    <Header filme={filme} onAssistirClicado={headerOpenModal} 
                      curtiu={curtiu}
                      inPlaylist={inPlaylist}
                      totalCurtidas={totalCurtidas}
                      onAddPlaylist={handleAddFilmePlaylist} 
                      onRemovePlaylist={handleRemoveFilmePlaylist}
                      onRemoveCurtida={handleRemoverCurtidaFilme}
                      onCurtir={handleCurtirFilme}
                    />
                </div>
            </div> 
              <div className="container-comentarios">
                <ComentariosContainer comentarios={comentarios} nota_avaliacao={filme.vote_average} />
            </div>

            {similares.length > 0 && (
                <div className="container-similares">
                    <Carrossel listadeFilmes={similares} descricao="Filmes Similares" />
                </div>
            )}

            {recomendacao.length > 0 && (
                <div className="container-recomendados">
                    <Carrossel listadeFilmes={recomendacao} descricao="Recomendados" />
                </div>
            )}
           
            <ModeladorTrailer 
                isOpen={isModalOpen} 
                onClose={handleCloseModal}  
                trailerKey={trailerKey} 
            />

            <Rodape />
        </div>
    );
}

export default FilmePage;