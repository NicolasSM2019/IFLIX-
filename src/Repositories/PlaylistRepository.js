import { db } from '../firebase'; 
import { addDoc, collection, deleteDoc, doc, getDocs, query, where } from 'firebase/firestore';

class PlaylistRepository {
  
  constructor() {
    this.collectionName = "playlist_filme";
  }

  async addFilmePlaylist(filme, perfil, user) {
  
    try {
      const docIdExiste = await this.isInPlaylist(filme, perfil, user);
      if(docIdExiste) {
        console.log(`Filme ja esta na playList (ID: ${docIdExiste})`);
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

      const docRef = await addDoc(collection(db, this.collectionName), playlistFilme);
      
      console.log(`Filme ${filme.id} adicionado à playlist (ID: ${docRef.id})`);
      return docRef.id; 

    } catch(error) {
      console.log(error);
      throw error;
    }
  }

  async removeFilmePlaylist(playlistDocId) {
    try {
      const docRef = doc(db, this.collectionName, playlistDocId);
      await deleteDoc(docRef);
      console.log(`Filme (Documento: ${playlistDocId}) removido.`);
      return true;
    } catch (error) {
      console.log(error);
      throw error;
    }
  }

  async isInPlaylist(filme, perfil, user) {
    try {
      const filmeId = Number(filme.id); 
      
      const perfilId = perfil.id;

      const q = query(
        collection(db, this.collectionName),
        where("userId", "==", user.uid)
      );
      const snapshot = await getDocs(q);

      const todosOsFilmesDoUsuario = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));

      const filmeEncontrado = todosOsFilmesDoUsuario.find(item => 
        item.filmeId === filmeId && item.perfilId === perfilId 
      );

      if (filmeEncontrado) {
        console.log(`filme ${filmeId} esta na playlist do perfil ${perfilId}`);
        return filmeEncontrado.id;
      } else {
        console.log(`filme ${filmeId} Nao esta na playlist do perfil ${perfilId}`);
        return null;
      }

    } catch (error) {
      console.log(error);
      return null;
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



  async getFilmesByUser(user) {
    try {
      const q = query(
        collection(db, this.collectionName),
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
  }
}

const playlistRepositoryInstance = new PlaylistRepository();
export default playlistRepositoryInstance;