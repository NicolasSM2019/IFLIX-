import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import FilmesServiceApi from "../Services/FilmesServiceApi";
import { MinhaListaLocalService } from "../Services/MinhaListaService";

import Banner from "../Components/FilmeBanner";
import Header from '../Components/FilmeHeader';
import ModeladorTrailer from '../Components/ModeladorTrailer';
import ComentariosContainer from '../Components/ComentariosContainer';
import Carrossel from "../Components/Carrossel";
import NotFound from "./NotFound";
// import FilmePageSkeleton from "../Components/FilmePageSkeleton"; 
import "./FilmePage.css";
import NavBar from "../Components/NavBar";

function FilmePage() {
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

    const headerOpenModal = () => {
       if (trailerKey) {    
        setIsModalOpen(true);
       } else {
        alert('Trailer não encontrado');
       }
    };

    const handleCloseModal = () => {
        setIsModalOpen(false);
    };

    const handleMinhaListaClick = () => {
        if (!filme) {
            alert("Erro: filme não carregado.");
            return;
        }

        try {
            const foiAdicionado = MinhaListaLocalService.adicionarItem(filme.id, filme.tipo);
            
            if (foiAdicionado) {
                alert(`${filme.titulo} foi adicionado à Minha Lista!`);
            } else {
                alert(`${filme.titulo} JÁ ESTÁ na Minha Lista.`);
            }
        } catch (error) {
            alert("Erro ao salvar na lista local.");
            console.error(error);
        }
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

                    <Header 
                        filme={filme} 
                        onAssistirClicado={headerOpenModal}
                        onMinhaListaClicado={handleMinhaListaClick} 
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