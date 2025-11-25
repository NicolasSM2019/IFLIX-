
import FilmesServiceApi from "../Services/FilmesServiceApi";


export const carregarDadosCatalogo = async (tipo, setItemList, setCarregando, setErro, genero, termoBusca) => {
  try {
    setCarregando(true); 
    setErro(null);
    let dados = [];
    const type = tipo === 'filmes' ? 'movie' : 'tv';
    
    
    if (termoBusca && termoBusca.trim() !== '') {
        console.log("Carregando dados por busca:", termoBusca);
        
        dados = await FilmesServiceApi.searchStream(termoBusca, type);

    
    } else if(genero) {
        console.log("Carregando dados do gênero:", genero);
        dados = await FilmesServiceApi.getByGenero(genero?.id, type);
    
    
    } else {
        dados = tipo === 'filmes' ? 
        await FilmesServiceApi.getPopularMovies() 
        : await FilmesServiceApi.getPopularSeries();
    }
    
    
    setItemList(dados);

  } catch (error) {
    
    setErro(`Falha ao carregar os dados: ${error?.message || 'Erro desconhecido'}`);
    console.error(error);
  } finally {
    
    setTimeout(() => {
      setCarregando(false);
    }, 350); 
  }
};


