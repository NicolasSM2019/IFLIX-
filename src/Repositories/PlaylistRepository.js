import { db } from '../firebase'; 
import { addDoc, collection, deleteDoc, doc, getDocs, query, setDoc, where } from 'firebase/firestore';

class PlaylistRepository {
  
  constructor() {
    this.collectionName = "playlist_filme";
  }

async addFilmePlaylist(filme, perfil, user) {
  
    try {
      const docIdExiste = await this.isInPlaylist(filme, perfil, user);
      if(docIdExiste) {
        console.log(`Filme ja esta na playList`);
        return docIdExiste;
      }

      const playlistFilme = {
        userId: user.uid,
        filmeId: filme.id,
        perfilId: perfil.id,
        perfilNome: perfil?.nome || user?.nomeCompleto || 'principal',
        created: new Date(),
        filme: filme,
        assistidido: false
      }

      const docRef = await addDoc(collection(db, this.collectionName), {
        ...playlistFilme
      });
      const docId = docRef.id; 

      console.log(`Filme ${filme.id} adicionado à playlist (ID: ${docId}) para ${user.uid}`);

      return docId;

    } catch(error) {
      console.log(error);
      throw error;
    }
  }

  async removeFilmePlaylist(playlistDocId) {
    try {
      const docRef = doc(db, this.collectionName, playlistDocId);
      await deleteDoc(docRef);

      console.log(`Filme (Documento: ${playlistDocId}) removido da playlist.`);

      return true;
    } catch (error) {
      console.log(error);
      throw error;
    }
  }

  async isInPlaylist(filme, perfil, user) {
    try {
      const filmeId = Number(filme.id);
      const perfilId = Number(perfil.id);
      const q = query(
        collection(db, this.collectionName),
        where("perfilId", "==", perfilId),
        where("userId", "==", user.uid),
        where("filmeId", "==", filmeId),
      );

      const snapshot = await getDocs(q);
    
      if(snapshot.empty){
        console.log(`filme ${filme.id} Nao esta na playlist do perfil ${perfil.id}`);
        return null;
      }else{
        const docId = snapshot.docs[0].id;
        console.log(`filme ${filme.id} esta na playlist do perfil ${perfil.id}`);
        return docId;
      }

    } catch (error) {
      console.log(error);
      return false;;
    }

  }

  async getFilmesByPerfil(perfil, user) {
    try {
      const q = query(
        collection(db, this.collectionName),
        where("perfilId", "==", perfil.id),
        where("userId", "==", user.uid)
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

  async getPlaylistsByUser(user) {
     try {
      const q = query(
        collection(db, this.collectionName),
        where("userId", "==", user.uid)
      );

      const snapshot = await getDocs(q);

      const todosOsFilmes = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));

      const playlistsAgrupadas = todosOsFilmes.reduce((acc, item) => {
          const key = item.perfilId; 
          
          if (!acc[key]) {
              acc[key] = { 
                  perfilId: item.perfilId, 
                  perfilNome: item.perfilNome, 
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