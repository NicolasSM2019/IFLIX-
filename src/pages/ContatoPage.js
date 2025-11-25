import { useState } from "react";
import "../pages/ContatoPage.css";
import Navbar from "../Components/NavBar";
import Rodape from "../Components/Rodape";
import emailjs from "@emailjs/browser";

function ContatoPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  function sendEmail(e) {
    e.preventDefault();

    if (name === "" || email === "" || message === "") {
      alert("Por favor, preencha todos os campos antes de enviar a mensagem.");
      return;
    }

    const templateParams = {
      from_name: name,
      email: email,
      message: message,
    };
    //https://www.emailjs.com/
    //cineclubiflix12@outlook.com
    emailjs
      .send("service_d2b6v4d", "template_eaxmram", templateParams, "6xkWJ2VQ5SYRYKT49")
      .then(
        (response) => {
          console.log("EMAIL ENVIADO", response.status, response.text);
          alert("Mensagem enviada com sucesso!");
          setName("");
          setEmail("");
          setMessage("");
        },
        (err) => {
          console.log("ERRO: ", err);
          alert("Ocorreu um erro ao enviar o email. Tente novamente mais tarde.");
        }
      );
  }

  return (
    <>
      <div className="Corpo-Contato">
        <Navbar />

        <h1 className="titulo-contato">Contato</h1>

        <form className="form-contato" onSubmit={sendEmail}>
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
