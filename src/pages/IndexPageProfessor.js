import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "./IndexPageProfessor.css";
import "./Netiflix.css"; 
import Rodape from "../Components/Rodape";
import BannerDeFundo from "../Imagens/Banner-ifllix.webp"; 
import filmesServiceApi from "../Services/FilmesServiceApi"; 
import Carrossel from "../Components/Carrossel";
import Logo from "../Components/Logo";
import { BiFontSize } from "react-icons/bi";


export default function IndexPageProfessor() {
  const [popularMovies, setPopularMovies] = useState([]);
  const [popularSeries, setPopularSeries] = useState([]);
  const [topRatedMovies, setTopRatedMovies] = useState([]);
  
  const [animacaoAcabou, setAnimacaoAcabou] = useState(false);

  useEffect(() => {
    const carregarDados = async () => {
      try {
        const [movies, series, top] = await Promise.all([
          filmesServiceApi.getPopularMovies(),
          filmesServiceApi.getPopularSeries(),
          filmesServiceApi.getTopRatedMovies(),
        ]);
        setPopularMovies(movies);
        setPopularSeries(series);
        setTopRatedMovies(top);
      } catch (err) {
        console.error("Erro ao carregar filmes", err);
      }
    };
    carregarDados();
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => {
      setAnimacaoAcabou(true);
    }, 5000); 
    
    return () => clearTimeout(timer);
  }, []);


  return (
    <>
      <div className={`netflix-header ${animacaoAcabou ? 'sumir' : ''}`}>
          <div className="scene-logo">
             <div className="logo-animado">
                <Logo tamanho="grande" style={{with: '100px'}} />
             </div>
          </div>
      </div>

      <div className="conteudo-apos-intro">
        <div className="page-container">

          <div className="cabecalho-site">
         
             <Logo tamanho="medio" />
             <Link to="/login" className="botao-entrar" style={{color: 'white', backgroundColor: '#23a509'}}>Entrar</Link>
          </div>

          <section className="hero-section" style={{ backgroundImage: `url(${BannerDeFundo})` }}>
            <div className="texto-hero">
                <h1 className="texto-principal-indexProfessor">Seja bem-vindo ao CineClube IFLIX, Projeto feito pelos alunos do  curso subsequente do IFAL Rio largo</h1>
            </div>
            <div className="fade-bottom"></div>
          </section>

          <section className="em-alta">
            {popularMovies.length > 0 && (
              <Carrossel descricao="Filmes Populares" listadeFilmes={popularMovies} />
            )}
          </section>
          
           <section className="em-alta">
            {popularSeries.length > 0 && (
              <Carrossel descricao="Séries Populares" listadeFilmes={popularSeries} />
            )}
          </section>

          <Rodape />
        </div>
      </div>
    </>
  );
}