import './FilmeComentarioPage.css';
import NavBar from '../Components/NavBar';
import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import FilmesServiceApi from '../Services/FilmesServiceApi'; 
import ComentariosCompleto from '../Components/ComentariosCompleto';
import Rodape from '../Components/Rodape';

function FilmeComentarioPage() {
    const { tipo, id } = useParams(); 
    
    const [listaDeComentarios, setListaDeComentarios] = useState([]);
    const [filme, setFilme] = useState(null); 
    
    const [isLoading, setIsLoading] = useState(true); 

    useEffect(() => {
        const buscarDados = async () => {
            
            if (id && tipo) {
                setIsLoading(true); 
                try {
                    const [dataComentarios, dataFilme] = await Promise.all([
                        FilmesServiceApi.getComentarios(id, tipo), 
                        FilmesServiceApi.getById(id, tipo)        
                    ]);

                    if (dataComentarios && Array.isArray(dataComentarios.results)) {
                        setListaDeComentarios(dataComentarios.results);
                    } else {
                         console.log("Nenhum comentário encontrado.");
                         setListaDeComentarios([]);
                    }
                    
                    setFilme(dataFilme);

                } catch (error) {
                    console.error("ERRO CRÍTICO ao buscar dados:", error);
                    setListaDeComentarios([]); 
                    setFilme(null); 
                } finally {
                    setIsLoading(false); 
                }
            } else {
                console.log("ID ou Tipo não encontrado na URL.");
                setIsLoading(false);
            }
        };
        
        buscarDados(); 
        
    }, [id, tipo]);

    if (isLoading) {
        return (
            <div className="filme-comentario-page">
                <NavBar />
                <p style={{ color: 'white', textAlign: 'center', marginTop: '20px' }}>
                    Carregando...
                </p>
            </div>
        );
    }

    if (!filme) {
        return (
             <div className="filme-comentario-page">
                <NavBar />
                <p style={{ color: 'white', textAlign: 'center', marginTop: '20px' }}>
                    Filme não encontrado.
                </p>
            </div>
        );
    }

    return (
        <div className="filme-comentario-page">
            <NavBar />
            <div> 
                
                <ComentariosCompleto
                    comentarios={listaDeComentarios} 
                    showAvaliacao={true}
                    nota_avaliacao={filme.nota_avaliacao} 
                    descricaoFilme={filme.sinopse} 
                    filme = {filme}
                 />
            </div>
             <Rodape />
        </div>
    );
}

export default FilmeComentarioPage;