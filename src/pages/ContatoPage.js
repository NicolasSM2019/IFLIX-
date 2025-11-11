import { useState } from "react";
import "../pages/ContatoPage.css";
import Navbar from "../Components/NavBar";
import Rodape from "../Components/Rodape";

function ContatoPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  return (
    <>
      <div className="Corpo-Contato">
        <Navbar />

        <h1 className="titulo-contato">Contato</h1>

        <form className="form-contato" onSubmit={() => {}}>
          <input
            className="input-contato"
            type="text"
            placeholder="Digite seu nome"
            onChange={(e) => setName(e.target.value)}
            value={name}
          />

          <input
            className="input-contato"
            type="text"
            placeholder="Digite seu email"
            onChange={(e) => setEmail(e.target.value)}
            value={email}
          />

          <textarea
            className="textarea-contato"
            placeholder="Digite sua mensagem..."
            onChange={(e) => setMessage(e.target.value)}
            value={message}
          />

          <input className="button" type="submit" value="Enviar" />
        </form>
      </div>
      <Rodape />
    </>
  );
}

export default ContatoPage;
