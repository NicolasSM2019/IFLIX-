import FilmesServiceApi from "./FilmesServiceApi.js";

class TrendsService {

    /**
     * Busca os filmes mais populares, busca os comentários para cada um,
     * e retorna uma lista ordenada pelo número de comentários.
     * @param {number} topN - O número de filmes a serem retornados no final.
     * @returns {Promise<Array>} - Uma promessa que resolve para a lista de filmes com seus comentários.
     */
    async getPorComentarios(topN = 10) {
        try {
            const filmesPopulares = await FilmesServiceApi.getPopularMovies();

            if (!filmesPopulares || filmesPopulares.length === 0) {
                return [];
            }

            // Para cada filme, buscar a contagem de comentários (reviews)
            // Usamos Promise.all para fazer todas as buscas em paralelo e ganhar tempo
            const filmesComContagemDeComentarios = await Promise.all(
                filmesPopulares.map(async (filme) => {
                    const comentariosInfo = await FilmesServiceApi.getComentarios(filme.id, 'movie');
                    return {
                        ...filme,
                        comentarios: comentariosInfo.results || [],
                        numero_comentarios: comentariosInfo.total_results || 0,
                    };
                })
            );

            const filmesOrdenados = filmesComContagemDeComentarios
                .sort((f1, f2) => f2.numero_comentarios - f1.numero_comentarios)
                .slice(0, topN);

            return filmesOrdenados;

        } catch (error) {
            console.error("Erro ao buscar filmes por comentários:", error);
            return [];
        }
    }
}

const trendServiceInstance =  new TrendsService();
export default trendServiceInstance;