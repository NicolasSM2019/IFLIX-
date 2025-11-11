import './SobrePage.css';
import logo from '../Imagens/netflix.png';
import NavBar from '../Components/NavBar';
import Rodape from '../Components/Rodape';


const SobrePage = () => {
  return (
    <>
      <NavBar/>
      <div class="sobre-container ">
        <div class="sobre-content ">
                <img src={logo} alt="logo" class="sobre-logo" />


          <h1>Sobre o projeto REACTFLIX</h1>

          <p>
            O Reactflix é um projeto inspirado na interface da Netflix com um foco educativo.

          </p>

          <p>
            Ele utiliza componentes reutilizáveis, hooks e integração com APIs
            de filmes e série
          </p>
        </div>
      </div>
      <Rodape></Rodape>
    </>
    
  );
};

export default SobrePage;
