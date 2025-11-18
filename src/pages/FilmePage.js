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
import NavBar from "../Components/NavBar";
// import "./FilmePage.css"; // (Removido, já foi importado acima)
import playlistRepository from "../Repositories/PlaylistRepository"; 
import { useAuth } from "../context/AuthContext";
import curtidasFilmeRepository from "../Repositories/CurtidasFilmeRepository";
import avaliacaoFilmeRepository from "../Repositories/AvaliacaoFilmeRepository";
import Rodape from "../Components/Rodape";
import ModalComentarios from "../Components/ModalComentarios"; 
import FilmeCarregando from "../Components/FilmeCarregando";   


function FilmePage() {

    const { currentUser } = useAuth();
    const { id, tipo } = useParams();
    const [trailerKey, setTrailerKey] = useState(null); 
    const [filme, setFilme] = useState(null);
    const [carregando, setCarregando] = useState(true);

    const [similares, setSimilares] = useState([]);
    const [recomendacao, setRecomendacao] = useState([]);
    const [comentarios, setComentarios] = useState([]);

    const [isTrailerModalOpen, setIsTrailerModalOpen] = useState(false);
    const [isComentarioModalOpen, setIsComentarioModalOpen] = useState(false); 

    const [curtiu, setCurtiu] = useState(false);
    const [curtidaId, setCurtidaId] = useState(null); 
    const [totalCurtidas, setTotalCurtidas] = useState(0);
    const [inPlaylist, setInPlaylist] = useState(false);
    const [playlistFilmeId, setPlaylistFilmeId] = useState(null); 

    
    const [provedor , setProvedor] = useState(null);


    const openComentarioModal = () => {setIsComentarioModalOpen(true)}
    const closeComentarioModal = () => {setIsComentarioModalOpen(false)}

   const handleSalvarComentario = async (textoDoComentario) => {
      if (!currentUser || !filme) return alert("Voce precisa estar logado");

      const perfilLogado = JSON.parse(localStorage.getItem('perfilLogado'));
      
      try {
        const notaPadrao = 5; 
        
        const novoComentario = await avaliacaoFilmeRepository.addAvaliacao(
            filme, 
            perfilLogado, 
            currentUser, 
            textoDoComentario, 
            notaPadrao
        );

        if (novoComentario){
          const comentarioFormatado = {
              author: perfilLogado.nome || "Eu", 
              content: textoDoComentario,
              id: novoComentario.id,
              author_details: {
                  avatar_path: perfilLogado.imagemUrl || null, 
                  rating: notaPadrao,
                  userId: currentUser.uid
              },
              created_at: new Date().toISOString()
          };

          setComentarios([comentarioFormatado, ...comentarios]);
          closeComentarioModal();
        }
      } catch (error) {
          console.error("Erro ao salvar comentário:", error);
      }
    };

    const handleRemoveComentario = async (comentarioId) => {
        if (window.confirm("Tem certeza que deseja apagar este comentário?")) {
            try {
                await avaliacaoFilmeRepository.removeAvaliacao(comentarioId);
                setComentarios(prevComentarios => 
                    prevComentarios.filter(c => c.id !== comentarioId)
                );
            } catch (error) {
                console.error("Erro ao remover comentário:", error);
                alert("Não foi possível apagar o comentário.");
            }
        }
    };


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
                const [dadosDoFilme, videoData, similaresData, recomendacaoData, comentariosApiData, provedorData] = await Promise.all([
                    FilmesServiceApi.getById(id, tipo),
                    FilmesServiceApi.getVideoTraile(id, tipo),
                    FilmesServiceApi.getSimilar(id, tipo),
                    FilmesServiceApi.getRecomedado(id, tipo),
                    FilmesServiceApi.getComentarios(id, tipo),
                    FilmesServiceApi.getStreamDeVideos(id, tipo)
                ]);

                const filmeId = Number(id);
                const comentariosFirebase = await avaliacaoFilmeRepository.getAvaliacoesByFilme(filmeId);
           
                const comentariosFirebaseFormatados = comentariosFirebase.map(fbComment => ({
                    author: fbComment.perfilNome || "Usuário",
                    content: fbComment.conteudo,
                    id: fbComment.id,
                    author_details: {
                      avatar_path: fbComment.perfilImagemUrl || null,
                      rating: fbComment.avaliacaoNota,
                      userId: fbComment.userId
                    },
                    created_at: fbComment.dataAvaliacao?.toDate().toISOString() || new Date().toISOString()
                }));

                const comentariosApi = comentariosApiData.results || [];
                const comentariosJuntos = [...comentariosFirebaseFormatados, ...comentariosApi];
                comentariosJuntos.sort((a, b) => new Date(b.created_at) - new Date(a.created_at));

                setComentarios(comentariosJuntos);
                setFilme(dadosDoFilme);
                const oficialTrailer = videoData.results.find(v => v.type === 'Trailer' && v.site === 'YouTube' && v.official);
                const anyTrailer = videoData.results.find(v => v.type === 'Trailer' && v.site === 'YouTube');
                setTrailerKey(oficialTrailer?.key || anyTrailer?.key || null);
                setSimilares(similaresData);
                setRecomendacao(recomendacaoData);
                setProvedor(provedorData);

            } catch (error) {
                console.error("Erro ao buscar dados do filme:", error);
                setFilme(null); 
            } finally {
                setCarregando(false);
            }
        };
        fetchFilme();
    }, [id, tipo]);

    useEffect(() => {
      const loadDados = async () => {
        if (!currentUser || !filme) {
            setCurtiu(false);
            setCurtidaId(null);
            setInPlaylist(false);
            setPlaylistFilmeId(null);
            setTotalCurtidas(0); 
            return;
        }
        const perfilLogado = JSON.parse(localStorage.getItem('perfilLogado'));
        const filmeId = Number(id);
        const curtidasCount = await curtidasFilmeRepository.getCurtidasByFilmeCount(filmeId);
        setTotalCurtidas(curtidasCount);
        const idDaCurtida = await curtidasFilmeRepository.wasCurtida(filme, currentUser);
        setCurtiu(!!idDaCurtida); 
        setCurtidaId(idDaCurtida); 
        const idDaPlaylist = await playlistRepository.isInPlaylist(filme, perfilLogado, currentUser);
        setInPlaylist(!!idDaPlaylist);
        setPlaylistFilmeId(idDaPlaylist);
      };
      loadDados();
    }, [id, filme, currentUser]); 

    const openTrailerModal = () => {
       if (trailerKey) {    
        setIsTrailerModalOpen(true);
       } else {
        alert('Trailer não encontrado');
       }
    };

    const closeTrailerModal = () => {
        setIsTrailerModalOpen(false);
    };

    const handleAddFilmePlaylist = async () => {
      if (!currentUser) return alert("Você precisa estar logado.");
      if (inPlaylist) return;
      const perfilLogado = JSON.parse(localStorage.getItem('perfilLogado'));
      const novoId = await playlistRepository.addFilmePlaylist(filme, perfilLogado, currentUser);
      if (novoId) {
        setInPlaylist(true);
        setPlaylistFilmeId(novoId);
      }
    };

    const handleRemoveFilmePlaylist = async () => {
       if (!playlistFilmeId) return; 
       await playlistRepository.removeFilmePlaylist(playlistFilmeId); 
       setInPlaylist(false);
       setPlaylistFilmeId(null);
     };

    const handleCurtirFilme = async () => {
      if (!currentUser) return alert("Você precisa estar logado.");
      if (curtiu) return; 
      const perfilLogado = JSON.parse(localStorage.getItem('perfilLogado'));
      await curtidasFilmeRepository.addCurtida(filme, perfilLogado, currentUser);
      const novoId = await curtidasFilmeRepository.wasCurtida(filme, currentUser);
      setCurtiu(true);
      setCurtidaId(novoId);
      setTotalCurtidas(totalCurtidas + 1); 
    };

    const handleRemoverCurtidaFilme = async () => {
       if (!curtidaId) return; 
       await curtidasFilmeRepository.removeCurtida(curtidaId); 
       setCurtiu(false);
       setCurtidaId(null);
       setTotalCurtidas(totalCurtidas - 1);
     };


    
    if (carregando) {
        return (
            <>
                <NavBar />
                <FilmeCarregando />  
            </>
        );
    }

    if (!filme) {
        return <NotFound />;
    }
    const providerHomepages = {
        'Netflix': 'https://www.netflix.com',
        'Amazon Prime Video': 'https://www.primevideo.com',
        'Max': 'https://www.max.com',
        'Disney Plus': 'https://www.disneyplus.com',
        'Star Plus': 'https://www.starplus.com',
        'Apple TV Plus': 'https://tv.apple.com',
        'Paramount Plus': 'https://www.paramountplus.com',
    };
    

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
                      onAssistirClicado={openTrailerModal} 
                      curtiu={curtiu}
                      inPlaylist={inPlaylist}
                      totalCurtidas={totalCurtidas}
                      onAddPlaylist={handleAddFilmePlaylist} 
                      onRemovePlaylist={handleRemoveFilmePlaylist}
                      onRemoveCurtida={handleRemoverCurtidaFilme}
                      onCurtir={handleCurtirFilme}
                      totalComentarios={comentarios.length}
                      onComentarClick={openComentarioModal}
                    />

                 {provedor && provedor.flatrate && (
                        <div className="stram-provedor-container">
                            <h3>Onde Assistir (Stream)</h3>
                            <div className="provedor-lista">
                                {provedor.flatrate.map((provider) => { 
                                    const homePageLink = providerHomepages[provider.provider_name];
                                    const targetLink = homePageLink || provedor.link; 
                                    return (
                                        <a 
                                            href={targetLink} 
                                            target="_blank" 
                                            rel="noopener noreferrer"
                                            key={provider.provider_id} 
                                            className="provedor-item-link"
                                            title={`Assistir em ${provider.provider_name}`}
                                        >
                                            <div className="provedor-item">
                                                <img 
                                                    src={`https://image.tmdb.org/t/p/w92${provider.logo_path}`} 
                                                    alt={provider.provider_name}
                                                />
                                            </div>
                                        </a>
                                    );
                                })}
                            </div>
                        </div>
                    )}
                </div>
            </div>

            <div className="container-comentarios">
                <ComentariosContainer 
                    comentarios={comentarios} 
                    nota_avaliacao={filme.vote_average}
                    onDeleteComentario={handleRemoveComentario}
                />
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
                isOpen={isTrailerModalOpen} 
                onClose={closeTrailerModal}  
                trailerKey={trailerKey} 
            />

            <ModalComentarios 
                isOpen={isComentarioModalOpen} 
                onClose={closeComentarioModal} 
                onSubmit={handleSalvarComentario} 
            />

            <Rodape />
        </div>
    );
}

export default FilmePage;