import React, { useEffect, useRef, useState } from "react";
import "./CarrosselHomeFilmes.css";

export default function CarrosselNetflix() {
  const rowRef = useRef(null);
  const [pause, setPause] = useState(false);

  const filmes = [
    { nome: "Filme 1", poster: "/Imagens/TwoPopes.jpg" },
    { nome: "Filme 2", poster: "/Imagens/Como-Treinar-Seu-Dragao-VT.jpg" },
    { nome: "Filme 3", poster: "/Imagens/stranger3.jpeg" },
    { nome: "Filme 4", poster: "/Imagens/LUP3.webp" },
    { nome: "Filme 5", poster: "/Imagens/oatirador.webp" },
    { nome: "Filme 6", poster: "/Imagens/round.jpg" },
    { nome: "Filme 7", poster: "/Imagens/stranger3.jpeg" },
    { nome: "Filme 8", poster: "/Imagens/The-Good-Place-NI.webp" },
    { nome: "Filme 9", poster: "/Imagens/thechosen.jpg" },
    { nome: "Filme 10", poster: "/Imagens/thegoodplace.webp" },
  ];

  const lista = [...filmes, ...filmes];

  useEffect(() => {
    if (!rowRef.current) return;

    const autoScroll = setInterval(() => {
      if (!pause) {
        rowRef?.current?.scrollBy({
          left: 1.2,
          behavior: "smooth",
        });


        if (rowRef.current.scrollLeft >= rowRef.current.scrollWidth / 2) {
          rowRef.current.scrollTo({ left: 0, behavior: "auto" });
        }
      }
    }, 20);

    return () => clearInterval(autoScroll);
  }, [pause]);

  return (
    <div className="cineflix-wrapper">
      <h2 className="titulo">Temos os conteúdos que você procura</h2>

      <div
        className="cineflix-row"
        ref={rowRef}
        onMouseEnter={() => setPause(true)}
        onMouseLeave={() => setPause(false)}
      >
        {lista.map((filme, i) => (
          <div className="poster" key={i}>
            <img src={filme.poster} alt={filme.nome} />
          </div>
        ))}
      </div>
    </div>
  );
}
