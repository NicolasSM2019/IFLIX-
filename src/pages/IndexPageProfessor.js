import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "./IndexPageProfessor.css";
import Rodape from "../Components/Rodape";
import BannerDeFundo from "../Imagens/BannerDeFundo.png";
import filmesServiceApi from "../Services/FilmesServiceApi";
import Carrossel from "../Components/Carrossel";
import CarrosselNum from "../Components/CarrosselNum";

export default function IndexPageProfessor() {
  const [openFAQ, setOpenFAQ] = useState({});
  const [popularMovies, setPopularMovies] = useState([]);
  const [popularSeries, setPopularSeries] = useState([]);
  const [topRatedMovies, setTopRatedMovies] = useState([]);

  useEffect(() => {
    const carregarTodosOsDados = async () => {
      try {
        const [movies, series, topRated] = await Promise.all([
          filmesServiceApi.getPopularMovies(),
          filmesServiceApi.getPopularSeries(),
          filmesServiceApi.getTopRatedMovies(),
        ]);

        setPopularMovies(movies);
        setPopularSeries(series);
        setTopRatedMovies(topRated);
      } catch (error) {
        console.error("Erro ao carregar dados:", error);
      }
    };

    carregarTodosOsDados();
  }, []);

  const toggleFAQ = (index) => {
    setOpenFAQ((prev) => ({
      ...prev,
      [index]: !prev[index],
    }));
  };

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
        "Cineclube IFlix é uma plataforma de streaming criada para oferecer filmes, séries, documentários e conteúdos exclusivos de forma rápida, intuitiva e sem anúncios. Nosso objetivo é entregar uma experiência moderna com atualizações constantes e suporte ao usuário de qualidade.",
    },
    {
      q: "Onde posso assistir?",
      a:
        "Você pode assistir em celulares, tablets, Smart TVs, computadores e notebooks. Basta acessar sua conta em qualquer dispositivo com internet. A plataforma é compatível com navegadores e dispositivos modernos.",
    },
    {
      q: "Posso cancelar a qualquer momento?",
      a:
        "Sim! Não existe fidelidade, multa ou taxa adicional. O cancelamento é simples e pode ser feito diretamente pelo painel do usuário a qualquer momento.",
    },
    {
      q: "Quais formas de pagamento são aceitas?",
      a:
        "Aceitamos cartões de crédito, cartões de débito e algumas carteiras digitais. Todos os pagamentos usam criptografia para garantir segurança total e proteção dos seus dados.",
    },
    {
      q: "Existe período de teste gratuito?",
      a:
        "Sim! Novos usuários podem testar a plataforma gratuitamente, com acesso total ao catálogo, sem limitações e sem compromisso. É uma forma de conhecer todos os recursos antes de assinar.",
    },
    {
      q: "Como entro em contato com o suporte?",
      a:
        "Nosso suporte funciona todos os dias. Você pode entrar em contato via e-mail ThiaguinhoDuguera@gmail.com ou pelo chat interno da plataforma, com respostas rápidas e eficientes.",
    },
  ];

  return (
    <div className="page-container">
      <div className="logo-topo">
        <img src="/CineLogo.png" alt="Cineclube IFlix" className="logo-cineflix" />
      </div>

      <Link to="/login" className="botao-entrar">
        Entrar
      </Link>

      <section
        className="hero-section"
        style={{
          backgroundImage: `url(${BannerDeFundo})`,
        }}
      >
        <div className="fade-top"></div>
        <div className="fade-bottom"></div>

        <div className="hero-buttons">
          <button onClick={() => scrollToSection("em-alta")}>Em Alta</button>
          <button onClick={() => scrollToSection("motivos")}>Vantagens</button>
          <button onClick={() => scrollToSection("aluno-section")}>Seção Educacional</button>
          <button onClick={() => scrollToSection("faq")}>Perguntas Frequentes</button>
        </div>
      </section>

      <section id="em-alta" className="em-alta">
        {popularMovies.length > 0 && (
          <Carrossel descricao="Filmes Populares" listadeFilmes={popularMovies} />
        )}
      </section>

      <section id="motivos" className="motivos">
        <h2>Por que escolher o Cineclube IFlix?</h2>
        <div className="motivos-grid">
          {motivos.map((motivo, i) => (
            <div className="motivo-card" key={i}>
              <div className="motivo-titulo">
                <span className="motivo-icone">{motivo.icon}</span>
                <h3>{motivo.title}</h3>
              </div>
              <p>{motivo.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="aluno-section" className="secao-aluno">
        <h2>Aluno</h2>
        <div className="aluno-grid">
          <div className="aluno-card">
            <h3>O que faz um Perfil de Aluno?</h3>
            <p>
              O perfil de aluno oferece uma experiência focada em aprendizagem contínua.
              O aluno recebe recomendações baseadas no seu nível escolar, histórico de estudo
              e matérias em destaque. Pode retomar rapidamente a última aula assistida,
              acessar revisões rápidas para provas e receber sugestões de conteúdos
              para fortalecer assuntos onde apresenta dificuldade. É uma experiência
              totalmente personalizada para estudar de forma prática e organizada.
            </p>
          </div>
          <div className="aluno-card">
            <h3>Revisão e Progresso</h3>
            <p>
              O aluno conta com cápsulas de revisão de 3 a 5 minutos, trilhas de estudo
              separadas por disciplina e indicadores de progresso, ajudando a manter
              a organização e melhorar o desempenho acadêmico. Além disso, ele pode visualizar
              gráficos de evolução, comparar seu desempenho em diferentes matérias, receber alertas
              sobre áreas que precisam de atenção e acessar relatórios detalhados de cada módulo
              concluído. O sistema incentiva a consistência nos estudos, recompensando o progresso
              contínuo e estimulando a revisão periódica de conteúdos essenciais.
            </p>
          </div>
          <div className="aluno-card">
            <h3>Recomendações Inteligentes</h3>
            <p>
              A plataforma sugere documentários, vídeos, séries educativas e conteúdos
              populares baseados no seu interesse e nas matérias do momento, deixando o
              aprendizado mais fluido e divertido. Essas recomendações são personalizadas
              com base em algoritmos que analisam o desempenho do aluno, suas preferências,
              histórico de estudos e temas em que apresenta dificuldades. Além disso, é possível
              receber sugestões de exercícios práticos, leituras complementares e vídeos
              explicativos que ajudam a consolidar o conhecimento de forma ativa e eficiente.
            </p>
          </div>
        </div>
      </section>

      <section id="professor-section" className="secao-professor">
        <h2>Professor</h2>
        <div className="professor-grid">
          <div className="professor-card">
            <h3>O que faz um Perfil de Professor?</h3>
            <p>
              O perfil de professor é focado em facilitar o planejamento das aulas.
              Ele recebe conteúdos alinhados, sugestões baseadas nas matérias
              que leciona e acesso a trilhas de ensino prontas para aplicação em sala.
              Também tem recomendações estratégicas para melhorar pontos que os alunos
              costumam ter dificuldade. O objetivo é economizar tempo e tornar o
              processo de ensino mais eficiente, permitindo que o professor foque
              na qualidade da aprendizagem e no acompanhamento individualizado.
            </p>
          </div>
          <div className="professor-card">
            <h3>Planejamento de Aulas</h3>
            <p>
              O professor pode montar listas personalizadas, salvar conteúdos favoritos,
              organizar sequências didáticas e acessar materiais atualizados para usar
              em suas aulas. Além disso, é possível criar planos de aula integrados
              com atividades práticas, quizzes, exercícios de revisão e vídeos educativos.
              A plataforma sugere métodos pedagógicos adaptados ao perfil da turma,
              ajuda na distribuição do conteúdo ao longo do semestre e permite compartilhar
              materiais com outros professores, promovendo colaboração e inovação no ensino.
            </p>
          </div>
          <div className="professor-card">
            <h3>Acompanhamento dos Alunos</h3>
            <p>
              A plataforma oferece dados detalhados sobre engajamento e progresso da turma,
              ajudando o professor a identificar onde reforçar o ensino e quais temas
              precisam de mais atenção. É possível visualizar gráficos de desempenho,
              comparar resultados individuais e coletivos, monitorar frequência e participação
              e receber alertas sobre alunos que podem precisar de suporte extra.
              Além disso, a plataforma permite gerar relatórios completos para pais
              ou coordenação, garantindo acompanhamento contínuo e decisões pedagógicas
              mais assertivas.
            </p>
          </div>
        </div>
      </section>

      <section id="faq" className="faq">
        <h2>Perguntas Frequentes</h2>
        <div className="faq-columns" aria-live="polite">
          {faqList.map((item, index) => (
            <div className="faq-item" key={index}>
              <div
                className="faq-question"
                onClick={() => toggleFAQ(index)}
                style={{ cursor: "pointer" }}
              >
                <span>{item.q}</span>
                <span>{openFAQ[index] ? "-" : "+"}</span>
              </div>
              {openFAQ[index] && <div className="faq-answer">{item.a}</div>}
            </div>
          ))}
        </div>
      </section>

      <Rodape />
    </div>
  );
}
