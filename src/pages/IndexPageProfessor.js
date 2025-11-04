import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./IndexPageProfessor.css";
import Rodape from "../Components/Rodape";
import CineLogo from "../imagens/CineLogo.png";

export default function IndexPageProfessor() {
  const [openFAQ, setOpenFAQ] = useState({});
  const navigate = useNavigate();

  const toggleFAQ = (index) => {
    setOpenFAQ((prev) => ({
      ...prev,
      [index]: !prev[index],
    }));
  };

  const handleLogoClick = () => {
    navigate("/");
  };

  return (
    <div className="page-container">
      <Link to="/LoginPage" className="botao-entrar">
        Entrar
      </Link>

      <section className="hero-section">
        <button className="cine-logo-btn" onClick={handleLogoClick}>
          <img
            src={CineLogo}
            alt="Logo Cineclube IFlix"
            className="cine-logo"
          />
        </button>

        <h1>Cineclube IFlix</h1>
      </section>

      <section className="em-alta">
        <h2>Em alta</h2>
        <div className="filmes">
          <div className="filme-card">Filme 1</div>
          <div className="filme-card">Filme 2</div>
          <div className="filme-card">Filme 3</div>
          <div className="filme-card">Filme 4</div>
          <div className="filme-card">Filme 5</div>
        </div>
      </section>

      <section className="motivos">
        <h2>Por que escolher o Cineclube IFlix?</h2>
        <div className="motivos-grid">
          <div className="motivo">🎬 Assista em qualquer dispositivo</div>
          <div className="motivo">🚫 Sem anúncios, sem interrupções</div>
          <div className="motivo">📅 Catálogo atualizado toda semana</div>
          <div className="motivo">⭐ Experiência premium</div>
        </div>
      </section>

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



