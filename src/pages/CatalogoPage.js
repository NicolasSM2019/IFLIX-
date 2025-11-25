import React, { useState, useEffect, useRef } from "react";

import NavBar from '../Components/NavBar';
import { useParams } from 'react-router-dom';
import CardFilmeExtendido from '../Components/CardFilmeExtendido';
import { carregarDadosCatalogo } from "../Configuracoes/Catalogo"; 
import "./CatalogoPage.css";
import CarrosselGenero from "../Components/CarrosselGenero.js";
import Rodape from '../Components/Rodape';
import CatalogoSkeleton from "../Components/CatalogoSkeleton"; 

import { FaSearch } from 'react-icons/fa'; 

function CatalogoPage() {
    const { tipo } = useParams();
    const [itemList, setItemList] = useState([]);
    const [carregando, setCarregando] = useState(true);
    const [erro, setErro] = useState(null);

    const [generoSelecionado, setGeneroSelecionado] = useState(null);
    
    
    const [termoBusca, setTermoBusca] = useState('');

    
    const [termoBuscaAprovado, setTermoBuscaAprovado] = useState('');


    useEffect(() => {
        
        carregarDadosCatalogo(tipo, setItemList, setCarregando, setErro, generoSelecionado, termoBuscaAprovado);
    }, [tipo, generoSelecionado, termoBuscaAprovado]); 


   
    const handleBuscar = () => {
        
        setTermoBuscaAprovado(termoBusca);
        
        setGeneroSelecionado(null);
    };

    
    const handleFiltroGenero = (genero) => {
        console.log('catalogo:genero::'+genero)
        setCarregando(true); 
        setGeneroSelecionado(genero);
        
        setTermoBusca('');
        setTermoBuscaAprovado(''); 
    };
    
    
    const handleKeyPress = (e) => {
        if (e.key === 'Enter') {
            handleBuscar();
        }
    };
    
    
    const handleLimparBusca = () => {
        setTermoBusca('');
        setTermoBuscaAprovado('');
    };


    const carouselRef = useRef(null);

    const listaParaRenderizar = itemList;

    if (carregando) {
        return (
            <div className='container'>
                <div className='navbar'>
                    <NavBar /> 
                </div>
                <CatalogoSkeleton />
            </div>
        );
    }
    
    if (erro) {
        return <div>Erro ao carregar o catálogo: {erro}</div>; 
    }
    

    return (
        
        <div className='container'>
            <div className='navbar'>
                <NavBar />
            </div>

            <div className="car-gen" >
                <CarrosselGenero handleFiltroGenero={handleFiltroGenero} tipo={tipo} generoSelecionado={generoSelecionado}/>
            </div>
            
            
            <div className="search-container">
                <div className="input-group">
                    <input
                        type="text"
                        placeholder="Buscar por título..."
                        
                        value={termoBusca}
                        onChange={(e) => setTermoBusca(e.target.value)}
                        onKeyDown={handleKeyPress} 
                        className="search-input" 
                    />
                    
                    
                    <button 
                        onClick={handleBuscar} 
                        className="search-button"
                        
                        disabled={termoBusca.trim() === '' || termoBusca === termoBuscaAprovado}
                    >
                        <FaSearch /> 
                    </button>
                    
                    
                    {termoBuscaAprovado && (
                        <button onClick={handleLimparBusca} className="clear-button">
                            &times;
                        </button>
                    )}
                </div>
            </div>

            <div className='containers-catalogo2'>
                
                <div className='containers-catalogo' ref={carouselRef}>
                    {
                        listaParaRenderizar.map((filme, idx) =>
                            <CardFilmeExtendido key={idx} filme={filme} />
                        )
                    }
                    
                    {listaParaRenderizar.length === 0 && (termoBuscaAprovado !== '' || generoSelecionado) && (
                        <p className="no-results">Nenhum resultado encontrado para sua seleção.</p>
                    )}
                </div>

            </div>
            
           <Rodape />
        </div>

         

    )
}

export default CatalogoPage;