import { db } from '../firebase'; 
import { collection, deleteDoc, doc, getDocs, query, setDoc, where } from 'firebase/firestore';

class PlaylistRepository {
  
  constructor() {
    this.collectionName = "playlist_filme";
  }

  async addFilmePlaylist(filme, perfil, user) {
    
    try {
      const playlistFilme = {
        id: user.uid + '-'+ perfil.id,
        userId: user.uid,
        filmeId: filme.id,
        playlistId: perfil.id,
        playlistNome: perfil.nomeCompleto,
        created: new Date(),
        filme: filme,
        assistidido: false
      }

      await setDoc(doc(db, this.collectionName, playlistFilme.id), {
        ...playlistFilme
      });

      console.log(`Filme ${filme.id} adicionado à playlist ${perfil.nome} para ${user.uid}`);

      return true;
    } catch(error) {
      console.log(error);
      throw error;
    }
  }

  async removeFilmePlaylist(playlistId) {
    try {
      const docRef = doc(db, this.collectionName, playlistId);
      await deleteDoc(docRef);

      console.log(`Filme (Documento: ${playlistId}) removido da playlist.`);

      return true;
    } catch (error) {
      console.log(error);
      throw error;
    }
  }

  async getFilmesByPerfil(perfilId, userId) {
      try {
        const q = query(
          collection(db, this.collectionName),
          where("playlistId", "==", perfilId),
          where("userId", "==", userId)
        );

        const snapshot = await getDocs(q);

        const filmes = snapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data()
        }));

        return filmes;
        
      } catch (error) {
        console.error("Erro ao buscar filmes por perfil:", error);
        return [];
      }
  }

  async getPlaylistsByUser(userId) {
     try {
      const q = query(
        collection(db, this.collectionName),
        where("userId", "==", userId)
      );

      const snapshot = await getDocs(q);

      const todosOsFilmes = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));

      const playlistsAgrupadas = todosOsFilmes.reduce((acc, item) => {
          const key = item.playlistId; 
          
          if (!acc[key]) {
              acc[key] = { 
                  playlistId: item.playlistId, 
                  playlistNome: item.playlistNome, 
                  filmes: [],
              };
          }

          acc[key].filmes.push(item.filme);
          
          return acc;
      }, {});

      return Object.values(playlistsAgrupadas);

    } catch (error) {
      console.error("Erro ao buscar e agrupar playlists por usuário:", error);
      return [];
    }
  }
}

const playlistRepositoryInstance = new PlaylistRepository();
export default playlistRepositoryInstance;