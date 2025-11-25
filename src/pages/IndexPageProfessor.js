import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "./IndexPageProfessor.css";
import Rodape from "../Components/Rodape";
import BannerDeFundo from "../Imagens/BannerDeFundo.png";
import filmesServiceApi from "../Services/FilmesServiceApi";
import CarrosselHomeFilmes from "../Components/CarrosselHomeFilmes";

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
          <CarrosselHomeFilmes filmes={popularMovies} />
        )}
      </section>

      <section id="motivos" className="motivos">
        <h2>Por que escolher o Cineclube IFlix?</h2>
        <div className="motivos-grid">
          {motivos.map((motivo, i) => (
            <div className="motivo-card" key={i}>
              <div className="motivo-titulo">
                <span className="motivo-icone">{motivo.icon}</span>
                <div className="motivo-titulo-texto">
                  <h3 className="motivo-titulo-cor">{motivo.title}</h3>
                </div>
              </div>
              <div className="motivo-texto-cor">
                <p>{motivo.text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section id="aluno-section" className="secao-aluno">
        <h2>Perfil De Aluno</h2>
        <div className="aluno-grid">
          <div className="aluno-card">
            <h3>O que faz um Perfil de Aluno?</h3>
            <p>
              O perfil de aluno oferece acesso direto a séries e filmes do catálogo,
              incluindo conteúdos selecionados especialmente para estudo. O aluno pode
              assistir aos materiais indicados pelos professores, acessar playlists
              educacionais e enviar comentários e dúvidas diretamente para o professor,
              facilitando a interação e o acompanhamento personalizado.
            </p>
          </div>

          <div className="aluno-card">
            <h3>Revisão e Progresso</h3>
            <p>
              O aluno também tem acesso a playlists compartilhadas pelo professor,
              contendo episódios, trechos específicos ou filmes completos utilizados
              em atividades, revisões ou estudos dirigidos. Assim, ele pode revisar
              conteúdos importantes, reforçar o aprendizado e organizar seu progresso
              de forma prática.
            </p>
          </div>

          <div className="aluno-card">
            <h3>Recomendações Inteligentes</h3>
            <p>
              A plataforma recomenda automaticamente séries, documentários e vídeos
              educativos com base no perfil escolar do aluno, tornando o aprendizado
              mais fluido. Além disso, o aluno pode consultar conteúdos extras,
              acessar materiais complementares e acompanhar seu histórico de estudo.
            </p>
          </div>
        </div>
      </section>

      <section id="professor-section" className="secao-professor">
        <h2>Perfil De Professor</h2>
        <div className="professor-grid">
          <div className="professor-card">
            <h3>O que faz um Perfil de Professor?</h3>
            <p>
              O perfil de professor permite organizar conteúdos de forma inteligente,
              acessar todo o catálogo de séries e filmes e preparar materiais para
              sua turma. O professor pode analisar os conteúdos disponíveis e escolher
              quais melhor se encaixam na matéria, tema ou atividade que está
              trabalhando com os alunos.
            </p>
          </div>

          <div className="professor-card">
            <h3>Planejamento de Aulas</h3>
            <p>
              O professor pode montar playlists personalizadas com filmes, séries,
              episódios ou trechos específicos. Essas playlists podem ser enviadas
              diretamente aos alunos, ajudando na revisão, reforço escolar e estudos
              direcionados. Cada playlist pode conter anotações, instruções e
              descrições para facilitar o entendimento.
            </p>
          </div>

          <div className="professor-card">
            <h3>Acompanhamento dos Alunos</h3>
            <p>
              Além disso, o professor tem a capacidade de selecionar partes exatas de
              episódios ou filmes — como cenas importantes, trechos conceituais ou
              explicações relevantes — e disponibilizá-las diretamente para o aluno.
              Assim, o processo de ensino se torna mais claro, objetivo e totalmente
              personalizado.
            </p>
          </div>
        </div>
      </section>

      <section id="faq" className="faq">
        <h2>Perguntas Frequentes</h2>

        <div className="faq-wrapper" aria-live="polite">
          {faqList.map((item, index) => (
            <div
              className={`faq-item ${openFAQ[index] ? "open" : ""}`}
              key={index}
            >
              <div
                className="faq-question"
                onClick={() => toggleFAQ(index)}
              >
                <span>{item.q}</span>
                <span className="faq-icon">{openFAQ[index] ? "−" : "+"}</span>
              </div>

              <div className="faq-answer" style={{ maxHeight: openFAQ[index] ? "300px" : "0px" }}>
                <p>{item.a}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <Rodape />
    </div>
  );
}
