
import React, { useState, useEffect } from "react";
import "./FilmePage.css";
import { useParams } from "react-router-dom";

import FilmesServiceApi from "../Services/FilmesServiceApi";

import Banner from "../Components/FilmeBanner";
import Header from '../Components/FilmeHeader';
import ModeladorTrailer from '../Components/ModeladorTrailer';
import ComentariosContainer from '../Components/ComentariosContainer';
import Carrossel from "../Components/Carrossel";
import NotFound from "./NotFound";
import NaveBar from "../Components/NavBar";
import NavBar from "../Components/NavBar";
import playlistRepository from "../Repositories/PlaylistRepository";
import { useAuth } from "../context/AuthContext";
import curtidasFilmeRepository from "../Repositories/CurtidasFilmeRepository";
import avaliacaoFilmeRepository from "../Repositories/AvaliacaoFilmeRepository";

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

    useEffect(() => {
        const fetchFilme = async () => {
            if (!id) {
                setCarregando(false);
                return;
            }

            setCarregando(true);
            setComentarios([]);
            setFilme(null);
            setTrailerKey(null);

            const dadosDoFilme = await FilmesServiceApi.getById(id, tipo);
            setFilme(dadosDoFilme);

            const videoData = await FilmesServiceApi.getVideoTraile(id, tipo);

            // CORRIGIDO: Usando 'YouTube' com letras maiúsculas, como vem da API
            const oficialTrailer = videoData.results.find(
                (video) => video.type === 'Trailer' && video.site === 'YouTube' && video.official
            );
            
            if (oficialTrailer) {
                setTrailerKey(oficialTrailer.key);
            } else {
                const anyTrailer = videoData.results.find(
                    (video) => video.type === 'Trailer' && video.site === 'YouTube'
                );
                if (anyTrailer) {
                    setTrailerKey(anyTrailer.key);
                }
            }
            
            if (dadosDoFilme) {
                const similaresData = await FilmesServiceApi.getSimilar(id, tipo);
                setSimilares(similaresData);

                const recomendacaoData = await FilmesServiceApi.getRecomedado(id, tipo);
                setRecomendacao(recomendacaoData);

                const comentariosData = await FilmesServiceApi.getComentarios(id, tipo);
                setComentarios(comentariosData.results || []);
            }
            
            setCarregando(false);
        };

        fetchFilme();
    }, [id, tipo]);

    useEffect(() => {
      const loadDados = async () => {
        console.log(`loading filme ${id} para o ususario ${currentUser?.uid}`)
        const filmeId = Number(id);
        
        const comentariosAutorais = await avaliacaoFilmeRepository.getAvaliacoesByFilme(filmeId);
        console.log(comentariosAutorais);

        const curtidas = await curtidasFilmeRepository.getCurtidasByFilmeCount(filmeId);
        console.log(`curtidas: ${curtidas}`);
      };

      loadDados();
    }, [id]);

    const headerOpenModal = () => {
       if (trailerKey) {    
        setIsModalOpen(true);
       } else {
        alert('Trailer não encontrado');
       }
    };

    const handleAddFilmePlaylist = () => {
      const perfilLogado = JSON.parse(localStorage.getItem('perfilLogado'));
      playlistRepository.addFilmePlaylist(filme, perfilLogado, currentUser);


      const avaliacaoTexto = "Bom filme";
      const avaliacaoNota = 9;
      avaliacaoFilmeRepository.addAvaliacao(filme, perfilLogado, currentUser, avaliacaoTexto, avaliacaoNota);
    };

    // const handleRemoveFilmePlaylist = (playlistFilmeId) => {
    //   playlistRepository.removeFilmePlaylist(playlistFilmeId);
    // };

    const handleCurtirFilme = () => {
      const perfilLogado = JSON.parse(localStorage.getItem('perfilLogado'));
      curtidasFilmeRepository.addCurtida(filme, perfilLogado, currentUser);
    };

    // const handleRemoverCurtidaFilme = (curtidaId) => {
    //   curtidasFilmeRepository.removeCurtida(curtidaId);
    // };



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
                <NaveBar />
            </div>
            <div className="PaidetodosFilme">
                <div className="divFilmeBanner">
                    <Banner filme={filme} />
                </div>
                <div className="infos">
                    <Header filme={filme} onAssistirClicado={headerOpenModal} 
                      onAddPlaylist={handleAddFilmePlaylist} 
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
        </div>
    );
}

export default FilmePage;