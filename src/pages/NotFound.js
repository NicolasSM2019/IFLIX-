import NavBar from '../Components/NavBar';
import Rodape from '../Components/Rodape';
import './NotFound.css';


function NotFound() {
    return (
        <div className='Corpo'>
            <NavBar />
            
            <div className='notfound-container'>
                
                <span className='Error-404'>ERROR - 404 </span>

                
                <span className='titleFound'> Filme não encontrado!</span>
        
                
            </div>

            <Rodape />
        </div>
    );
}

export default NotFound;
