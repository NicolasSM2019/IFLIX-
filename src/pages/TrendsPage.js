import React, { useState, useEffect } from 'react';
import './TrendsPage.css';
import trendsService from '../Services/TrendsService';
import NavBar from '../Components/NavBar';
import { Link } from 'react-router-dom';

import CardFilmeExtendido from '../Components/CardFilmeExtendido';
import ComentariosContainer from '../Components/ComentariosContainer';
import Rodape from '../Components/Rodape';


function TrendsPage() {
    const [topFilmes, setTopFilmes] = useState([]);
    const [carregando, setCarregando] = useState(true);

    useEffect(() => {
        const buscarDados = async () => {
            try {
                const filmes = await trendsService.getPorComentarios(10);
                setTopFilmes(filmes);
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
                            <Link className='comentarios-box' to={`/${filme.tipo}/${filme.id}/comentarios`}>                         
                                <ComentariosContainer 
                                    comentarios={filme.comentarios} 
                                    nota_avaliacao={filme.nota_avaliacao}
                                    showAvaliacao={false} 
                                />
                            </Link>
                        </div>     
                    )
                }
            </div>
             <Rodape />
        </div>
    );
}

export default TrendsPage;