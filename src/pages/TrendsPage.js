// Arquivo: src/Pages/TrendsPage.js

import React, { useState, useEffect } from 'react'; // 1. Importar os hooks
import './TrendsPage.css';
import trendsService from '../Services/TrendsService';
import NavBar from '../Components/NavBar';

import CardFilmeExtendido from '../Components/CardFilmeExtendido';
import ComentariosContainer from '../Components/ComentariosContainer';

function TrendsPage() {
    const [topFilmes, setTopFilmes] = useState([]);
    const [carregando, setCarregando] = useState(true);

    useEffect(() => {
        const buscarDados = async () => {
            try {
                const filmes = await trendsService.getPorComentarios(10);
                setTopFilmes(filmes); // Guarda os filmes no estado
            } catch (error) {
                console.error("Erro na página Trends:", error);
            } finally {
                setCarregando(false);
            }
        };

        buscarDados();
    }, []); 
    if (carregando) {
        return (
            <div className='container'>
                <div className='navbar'><NavBar /></div>
                <div className='loading-message'>Carregando filmes mais comentados...</div>
            </div>
        );
    }

    return (
        <div className='container'>
            <div className='navbar'>
                <NavBar />
            </div>
            <div className='container-trends'>
                {
                    topFilmes.map((filme) => 
                        <div className='container-filmeComentado' key={filme.id}> 
                            <div className='filme-box'>
                                <CardFilmeExtendido filme={filme} />
                            </div>
                            <div className='comentarios-box'>                         
                                <ComentariosContainer 
                                    comentarios={filme.comentarios} 
                                    nota_avaliacao={filme.nota_avaliacao}
                                    showAvaliacao={false} 
                                />
                            </div>
                        </div>     
                    )
                }
            </div>
        </div>
    );
}

export default TrendsPage;