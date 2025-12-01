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


  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const motivos = [
    {
      icon: "🎞️",
      title: "Assista em qualquer lugar",
      text:
        "Com o Cineclube IFlix, você tem liberdade total para curtir filmes, séries e documentários em celulares, tablets, computadores ou Smart TVs. Quer no sofá, no transporte ou durante uma viagem? Nossa plataforma se adapta ao seu estilo de vida, garantindo imagem e som de alta qualidade sempre que você quiser.",
    },
    {
      icon: "📅",
      title: "Atualizações semanais",
      text:
        "Fique sempre por dentro das novidades! Toda semana adicionamos novos títulos, lançamentos e conteúdos exclusivos. Do clássico ao contemporâneo, do documentário à ficção, você terá acesso a um catálogo diversificado que atende a todos os gostos e interesses.",
    },
    {
      icon: "🚫",
      title: "Zero anúncios",
      text:
        "Desfrute da sua maratona sem interrupções de propagandas. A experiência é totalmente imersiva, permitindo que você mergulhe de cabeça nas histórias que ama, sem distrações e com total conforto.",
    },
    {
      icon: "⭐",
      title: "Experiência premium",
      text:
        "O Cineclube IFlix oferece imagem de alta definição, som cristalino e interface intuitiva. Recursos como playlists personalizadas, recomendações inteligentes e conteúdos organizados por gênero tornam sua jornada mais prática, divertida e inesquecível.",
    },
  ];

  const faqList = [
    {
      q: "O que é Cineclube IFlix?",
      a:
        "O Cineclube IFlix é uma plataforma digital criada para oferecer filmes, séries, documentários, conteúdos educativos e materiais exclusivos de forma rápida e intuitiva. Nossa missão é proporcionar uma experiência moderna, sem anúncios e com atualizações constantes. Além disso, a plataforma foi pensada tanto para entretenimento quanto para fins educacionais, permitindo que professores compartilhem conteúdos com alunos, criem playlists direcionadas e selecionem cenas específicas para estudo. É um ambiente completo, seguro e acessível para todos os tipos de público.",
    },
    {
      q: "Onde posso assistir?",
      a:
        "Você pode assistir ao Cineclube IFlix em praticamente qualquer dispositivo moderno com conexão à internet: celulares Android e iOS, tablets, Smart TVs, notebooks e computadores. A plataforma funciona nos navegadores mais utilizados, como Google Chrome, Firefox e Safari. Também oferecemos suporte para telas maiores, garantindo qualidade de som e imagem adaptável automaticamente à velocidade da sua internet. Você pode assistir em casa, no trabalho, na escola ou onde estiver, sem qualquer limitação.",
    },
    {
      q: "Posso cancelar a qualquer momento?",
      a:
        "Aceitamos cartões de crédito, cartões de débito e diversas carteiras digitais compatíveis com o sistema. Todos os pagamentos são processados usando criptografia avançada, garantindo que suas informações pessoais e bancárias permaneçam totalmente protegidas. Em breve, adicionaremos novas opções como PIX recorrente e pagamento via boleto digital.",
    },
    {
      q: "Quais formas de pagamento são aceitas?",
      a:
        "Aceitamos cartões de crédito, cartões de débito e algumas carteiras digitais. Todos os pagamentos usam criptografia para garantir segurança total e proteção dos seus dados.",
    },
    {
      q: "Existe período de teste gratuito?",
      a:
        "Sim! Todos os novos usuários têm direito a um período de teste gratuito, com acesso completo ao catálogo, sem limitações e sem anúncios. Durante o teste, você pode explorar filmes, séries, playlists educativas, funcionalidades de professor e aluno, além de recursos extras como listas personalizadas. Ao final do período, você decide se deseja continuar — sem pressionar, sem cobranças automáticas escondidas.",
    },
    {
      q: "Como entro em contato com o suporte?",
      a:
        "Nosso suporte está disponível exclusivamente de segunda a sexta-feira, até às 19h. Durante esses dias e horários, nossa equipe está pronta para ajudar com dúvidas, problemas técnicos e orientações sobre o uso da plataforma. Atualmente, o atendimento é realizado apenas por e-mail, garantindo um processo mais organizado e eficiente. Para entrar em contato, envie sua mensagem diretamente para: ThiaguinhoDuguera@gmail.com. Todas as solicitações são respondidas o mais rápido possível dentro do horário de funcionamento.",
    },
  ];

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