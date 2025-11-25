import { db } from '../firebase'; 
import { addDoc, collection, deleteDoc, doc, getDocs, limit, orderBy, query, where } from 'firebase/firestore';

class AvaliacaoFilmeRepository {
  constructor() {
    this.collectionName = "avaliacao_filme";
  }

async addAvaliacao(filme, perfil, user, texto, avaliacaoNota) {
    try {
      const avaliacaoFilme = {
        filmeId: filme.id,
        userId: user.uid,
        perfilId: perfil.id,
        avaliacaoNota: avaliacaoNota,
        conteudo: texto,
        dataAvaliacao: new Date(),
        
        perfilNome: perfil.nome  || "Anônimo",
        perfilImagemUrl: perfil.imagemUrl || null
      }

      const docRef = await addDoc(collection(db, this.collectionName), avaliacaoFilme);

      console.log(`Avaliação ${docRef.id} adicionada ao filme ${avaliacaoFilme.filmeId}`);
      
      return { id: docRef.id, ...avaliacaoFilme };

    } catch (error) {
      console.error("Erro ao adicionar avaliação.", error);
      return null;
    }
  }

  async removeAvaliacao(avaliacaoId) {
    try {
      const docRef = doc(db, this.collectionName, avaliacaoId);
      await deleteDoc(docRef);

      console.log(`Filme (Documento: ${avaliacaoId}) removida.`);

      return true;
    } catch (error) {
      console.error("Erro ao remover avaliação.", error);
    }
  }

  async getAvaliacoesByFilme(filmeId) {
    try {
      const q = query(
        collection(db, this.collectionName),
        where("filmeId", "==", filmeId),
      );

      const snapshot = await getDocs(q);
      
      const avaliacoes = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));

      return avaliacoes;

    } catch (error) {
      console.error("Erro ao buscar avaliações.", error);
    }
  }

  async getAvaliacoesByUser(user) {
    try {
      const q = query(
        collection(db, this.collectionName),
        where("userId", "==", user.uid),
      );

      const snapshot = await getDocs(q);
      
      const avaliacoes = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));

      return avaliacoes;

    } catch (error) {
      console.error("Erro ao buscar avaliações.", error);
    }
  }
  async getAllAvaliacoes() {
    try {
      const q = query(
        collection(db, this.collectionName),
        orderBy("dataAvaliacao", "desc"), 
        limit(50)
        
      );

      const snapshot = await getDocs(q);
      
      const avaliacoes = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));

      return avaliacoes;

    } catch (error) {
      console.error("Erro ao buscar todos os comentários:", error);
      return [];
    }
}
}

const avaliacaoFilmeRepository = new AvaliacaoFilmeRepository();
export default avaliacaoFilmeRepository;