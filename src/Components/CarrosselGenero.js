import './CarrosselGenero.css'
import FilmesServiceApi from '../Services/FilmesServiceApi'
import { useEffect, useState } from 'react'

function CarrosselGenero ({handleFiltroGenero, generoSelecionado}, tipo){

    const [generos, setGeneros] = useState([]);
    const type = tipo == 'series' ? 'tv' : 'movie';

    const [teste, setTeste] = useState(null);
    const handleTeste = (genero) => {
        setTeste(genero);
        console.log('dsfsdf', teste);
    };

    console.log('generoSelecionado:', generoSelecionado);

    useEffect(() => {
        const fetchGeneros = async () => {
            try {
                const result = await FilmesServiceApi.getGeneros(type);
                setGeneros(result);
                
            } catch (error) {
                console.error("Erro ao buscar gêneros:", error);
            }
        };

        fetchGeneros();
    }, []);

    return(
        <div className='container-generos'>
            <div key={0} className={generoSelecionado? 'botao-genero' : 'botao-genero-clicado'} onClick={() => handleFiltroGenero(null)}>
                Todos
            </div>
            {generos.map((genero) => ( 
            
                <div key={genero.id} className={generoSelecionado? generoSelecionado.id == genero.id ? 'botao-genero-clicado': 'botao-genero' : 'botao-genero'} onClick={() => handleFiltroGenero(genero)}>
                    {genero.name}
                </div>
            ))}
        </div>
    )

}

export default CarrosselGenero