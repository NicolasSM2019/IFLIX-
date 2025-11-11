import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./IndexPageProfessor.css";
import Rodape from "../Components/Rodape";


export default function IndexPageProfessor() {
  const [openFAQ, setOpenFAQ] = useState({});

  const toggleFAQ = (index) => {
    setOpenFAQ((prev) => ({
      ...prev,
      [index]: !prev[index],
    }));
  };

  return (
    <div className="page-container">

      {/* Logo e botão Entrar */}
      <div className="logo-topo">Cineclube IFlix</div>
      <Link to="/LoginPage" className="botao-entrar">Entrar</Link>

      {/* Banner com fade suave */}
      <section className="hero-section">
        <div className="fade-top"></div>
        <div className="fade-bottom"></div>
      </section>

      {/* Seção "Em alta" */}
      <section className="em-alta">
        <h2>Em alta</h2>
        <div className="filmes">
          {[...Array(10)].map((_, i) => (
            <div className="filme-card-index" key={i}>
              Filme {i + 1}
            </div>
          ))}
        </div>
      </section>

      {/* Seção Motivos */}
      <section className="motivos">
        <h2>Por que escolher o Cineclube IFlix?</h2>
        <div className="motivos-grid">
          {[
            { icon: "🎬", title: "Acesse em qualquer lugar", text: "Assista em celulares, TVs, tablets e computadores com total liberdade e qualidade." },
            { icon: "📅", title: "Atualizações semanais", text: "Receba novos filmes e séries toda semana, sempre com novidades e lançamentos." },
            { icon: "🚫", title: "Sem anúncios", text: "Desfrute da sua maratona sem interrupções nem propagandas irritantes." },
            { icon: "⭐", title: "Experiência premium", text: "Imagem e som excepcionais para a melhor experiência de entretenimento possível." },
          ].map((motivo, i) => (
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

      {/* FAQ */}
      <section className="faq">
        <h2>Perguntas frequentes</h2>
        {[
          {
            q: "O que é Cineclube IFlix?",
            a: "Cineclube IFlix é uma plataforma de streaming que oferece filmes, séries e conteúdos exclusivos para todos os dispositivos, sem anúncios e com catálogo atualizado semanalmente.",
          },
          {
            q: "Onde posso assistir?",
            a: "Você pode assistir no seu celular, tablet, Smart TV ou computador.",
          },
          {
            q: "Posso cancelar a qualquer momento?",
            a: "Sim, você pode cancelar quando quiser, sem taxas ou complicações.",
          },
          {
            q: "Quais formas de pagamento são aceitas?",
            a: "Aceitamos cartões de crédito, débito e algumas carteiras digitais.",
          },
          {
            q: "Existe período de teste gratuito?",
            a: "Sim, oferecemos um período de teste gratuito para novos usuários.",
          },
          {
            q: "Como entro em contato com o suporte?",
            a: "Você pode entrar em contato pelo e-mail suporte@cineclubeiflix.com ou pelo chat dentro da plataforma.",
          },
        ].map((item, index) => (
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
      </section>

      <Rodape />
    </div>
  );
}
