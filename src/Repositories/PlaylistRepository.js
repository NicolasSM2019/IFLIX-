import { db } from '../firebase'; 
import { addDoc, collection, deleteDoc, doc, getDocs, query, where } from 'firebase/firestore';

class PlaylistRepository {
  
  constructor() {
    this.collectionName = "playlist_filme";
  }

  async addFilmePlaylist(filme, perfil, user) {
    try {
      const docIdExiste = await this.isInPlaylist(filme, perfil, user);
      if (docIdExiste) {
        console.log(`Filme já está na playlist (ID: ${docIdExiste})`);
        return docIdExiste; 
      }

      const playlistFilme = {
        userId: user.uid,
        filmeId: filme.id,
        perfilId: perfil.id,
        perfilNome: perfil?.nome || user?.displayName || 'principal',
        created: new Date(),
        filme: {
          ...filme,
          media_type: filme.media_type || (filme.title ? 'movie' : 'tv')
        },
        assistido: false
      };

      const docRef = await addDoc(collection(db, this.collectionName), playlistFilme);
      console.log(`Filme ${filme.id} adicionado à playlist (Doc: ${docRef.id})`);
      return docRef.id; 

    } catch (error) {
      console.error("Erro ao adicionar filme na playlist:", error);
      throw error;
    }
  }

  async removeFilmePlaylist(filme, perfil , user) {
    try {
      const q = query(
        collection(db, this.collectionName),
        where("userId", "==", user.uid),
        where("filmeId", "==", Number(filme.id)),
        where("perfilId", "==", perfil.id)
      );  
      const snapshot = await getDocs(q);
      if(snapshot.empty) {
        console.log(`Filme ${filme.id} não estava na playlist.()`);
        return null;
      }
      const deletePromises = snapshot.docs.map(documento => 
        deleteDoc(doc(db, this.collectionName, documento.id))
      );
      await Promise.all(deletePromises);
      console.log(`Filme ${filme.id} removido da playlist.`);
      return true;
      }
      catch (error) {
        console.error("Erro ao remover filme da playlist:", error);
        return false;
      }
     
  }

  async isInPlaylist(filme, perfil, user) {
    try {
      const filmeId = Number(filme.id);
      const q = query(
        collection(db, this.collectionName),
        where("userId", "==", user.uid),
        where("perfilId", "==", perfil.id),
        where("filmeId", "==", Number(filme.id))
      );

      const snapshot = await getDocs(q);
      if (!snapshot.empty) {
        const doc = snapshot.docs[0];
        return doc.id;
      } 
      return null;

    } catch (error) {
      console.error("Erro ao verificar playlist:", error);
      return null;
    }
  }

  async getFilmesByPerfil(user, perfil) {
    if (!user || !user.uid) {
      console.warn("getFilmesByPerfil: usuário não autenticado");
      return [];
    }
    if (!perfil || !perfil.id) {
      console.warn("getFilmesByPerfil: perfil inválido ou sem ID", perfil);
      return [];
    }

    try {
      const q = query(
        collection(db, this.collectionName),
        where("userId", "==", user.uid),
        where("perfilId", "==", perfil.id) 
      );

      const snapshot = await getDocs(q);
      const filmes = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));

      console.log(`Playlist carregada: ${filmes.length} itens para o perfil ${perfil.id}`);
      return filmes;

    } catch (error) {
      console.error("Erro ao buscar filmes por perfil:", error);
      return [];
    }
  }

  async getFilmesByUser(user) {
    if (!user || !user.uid) return [];

    try {
      const q = query(
        collection(db, this.collectionName),
        where("userId", "==", user.uid)
      );

      const snapshot = await getDocs(q);
      return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    } catch (error) {
      console.error("Erro ao buscar playlist do usuário:", error);
      return [];
    }
  }
}

const playlistRepositoryInstance = new PlaylistRepository();
export default playlistRepositoryInstance;