import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./IndexPageProfessor.css";
import Rodape from "../Components/Rodape";

export default function IndexPageProfessor() {
  // Estado para controlar quais perguntas estão abertas
  const [openFAQ, setOpenFAQ] = useState({});

  const toggleFAQ = (index) => {
    setOpenFAQ((prev) => ({
      ...prev,
      [index]: !prev[index],
    }));
  };

  return (
    <div className="page-container">
      {/* Botão Entrar (leva para /login) */}
      <Link to="/login" className="botao-entrar">
        Entrar
      </Link>

      {/* Seção principal */}
      <section className="hero-section">
        <h1>Filmes, séries e muito mais. Sem limites.</h1>
        <p>Assista onde quiser. Cancele quando quiser.</p>
        <div className="hero-action">
          <input type="email" placeholder="Email" />
          <button>Vamos lá &gt;</button>
        </div>
      </section>

      {/* Em alta */}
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

      {/* Motivos */}
      <section className="motivos">
        <h2>Por que escolher o Cineclube IFlix?</h2>
        <div className="motivos-grid">
          <div className="motivo">🎬 Assista em qualquer dispositivo</div>
          <div className="motivo">🚫 Sem anúncios, sem interrupções</div>
          <div className="motivo">📅 Catálogo atualizado toda semana</div>
          <div className="motivo">⭐ Experiência premium</div>
        </div>
      </section>

      {/* FAQ */}
      <section className="faq">
        <h2>Perguntas frequentes</h2>

        {/* Pergunta 1 */}
        <div className="faq-item">
          <div
            className="faq-question"
            onClick={() => toggleFAQ(1)}
            style={{ cursor: "pointer" }}
          >
            <span>O que é Cineclube IFlix?</span>
            <span>{openFAQ[1] ? "-" : "+"}</span>
          </div>
          {openFAQ[1] && (
            <div className="faq-answer">
              Cineclube IFlix é uma plataforma de streaming que oferece filmes,
              séries e conteúdos exclusivos para todos os dispositivos, sem
              anúncios e com catálogo atualizado semanalmente.
            </div>
          )}
        </div>

        {/* Pergunta 2 */}
        <div className="faq-item">
          <div
            className="faq-question"
            onClick={() => toggleFAQ(2)}
            style={{ cursor: "pointer" }}
          >
            <span>Onde posso assistir?</span>
            <span>{openFAQ[2] ? "-" : "+"}</span>
          </div>
          {openFAQ[2] && (
            <div className="faq-answer">
              Você pode assistir no seu celular, tablet, Smart TV ou computador.
            </div>
          )}
        </div>

        {/* Pergunta 3 */}
        <div className="faq-item">
          <div
            className="faq-question"
            onClick={() => toggleFAQ(3)}
            style={{ cursor: "pointer" }}
          >
            <span>Posso cancelar a qualquer momento?</span>
            <span>{openFAQ[3] ? "-" : "+"}</span>
          </div>
          {openFAQ[3] && (
            <div className="faq-answer">
              Sim, você pode cancelar quando quiser, sem taxas ou complicações.
            </div>
          )}
        </div>

        {/* Pergunta 4 */}
        <div className="faq-item">
          <div
            className="faq-question"
            onClick={() => toggleFAQ(4)}
            style={{ cursor: "pointer" }}
          >
            <span>Quais formas de pagamento são aceitas?</span>
            <span>{openFAQ[4] ? "-" : "+"}</span>
          </div>
          {openFAQ[4] && (
            <div className="faq-answer">
              Aceitamos cartões de crédito, débito e algumas carteiras digitais.
            </div>
          )}
        </div>

        {/* Pergunta 5 */}
        <div className="faq-item">
          <div
            className="faq-question"
            onClick={() => toggleFAQ(5)}
            style={{ cursor: "pointer" }}
          >
            <span>Existe período de teste gratuito?</span>
            <span>{openFAQ[5] ? "-" : "+"}</span>
          </div>
          {openFAQ[5] && (
            <div className="faq-answer">
              Sim, oferecemos um período de teste gratuito para novos usuários.
            </div>
          )}
        </div>

        {/* Pergunta 6 */}
        <div className="faq-item">
          <div
            className="faq-question"
            onClick={() => toggleFAQ(6)}
            style={{ cursor: "pointer" }}
          >
            <span>Como entro em contato com o suporte?</span>
            <span>{openFAQ[6] ? "-" : "+"}</span>
          </div>
          {openFAQ[6] && (
            <div className="faq-answer">
              Você pode entrar em contato pelo e-mail suporte@cineclubeiflix.com
              ou pelo chat dentro da plataforma.
            </div>
          )}
        </div>
      </section>

      {/* Rodapé */}
      <Rodape />
    </div>
  );
}


