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
      {/* Botão de entrar */}
      <Link to="/LoginPage" className="botao-entrar">
        Entrar
      </Link>

      {/* Seção principal (Hero) */}
      <section className="hero-section">
        <h1>Cineclube IFlix</h1>
      </section>

      {/* Seção "Em alta" */}
      <section className="em-alta">
        <h2>Em alta</h2>
        <div className="filmes">
          {[...Array(10)].map((_, i) => (
            <div className="filme-card" key={i}>
              Filme {i + 1}
            </div>
          ))}
        </div>
      </section>

      {/* === Seção "Motivos" (Atualizada) === */}
      <section className="motivos">
        <h2>Por que escolher o Cineclube IFlix?</h2>
        <div className="motivos-grid">
          <div className="motivo-card">
            <div className="motivo-icone">🎬</div>
            <h3>Acesse em qualquer lugar</h3>
            <p>
              Assista em celulares, TVs, tablets e computadores com total
              liberdade e qualidade.
            </p>
          </div>
          <div className="motivo-card">
            <div className="motivo-icone">📅</div>
            <h3>Atualizações semanais</h3>
            <p>
              Receba novos filmes e séries toda semana, sempre com novidades e
              lançamentos.
            </p>
          </div>
          <div className="motivo-card">
            <div className="motivo-icone">🚫</div>
            <h3>Sem anúncios</h3>
            <p>
              Desfrute da sua maratona sem interrupções nem propagandas
              irritantes.
            </p>
          </div>
          <div className="motivo-card">
            <div className="motivo-icone">⭐</div>
            <h3>Experiência premium</h3>
            <p>
              Imagem e som excepcionais para a melhor experiência de
              entretenimento possível.
            </p>
          </div>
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
