import { db } from '../firebase'; 
import { addDoc, collection, deleteDoc, doc, getDocs, limit, orderBy, query, where } from 'firebase/firestore';
import usuarioRepository from './UsuarioRepository';

class AvaliacaoFilmeRepository {
  constructor() {
    this.collectionName = "avaliacao_filme";
  }

  // --- FUNÇÃO UNIFICADA (DADOS + PONTOS) ---
  async addAvaliacao(filme, perfil, user, texto, avaliacaoNota) {
    try {
      // 1. Prepara os dados do comentário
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

      // 2. Salva no Firebase
      const docRef = await addDoc(collection(db, this.collectionName), avaliacaoFilme);

      // 3. ADICIONA OS PONTOS (+10)
      // (Certifique-se que a função adicionarPontos existe no UsuarioRepository)
      if (usuarioRepository.adicionarPontos) {
          await usuarioRepository.adicionarPontos(user.uid, 10);
      }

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

      // (Opcional) Se quiser remover pontos ao apagar o comentário, 
      // precisaria passar o user.uid aqui também.
      console.log(`Avaliação (Documento: ${avaliacaoId}) removida.`);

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
        // Adicionei o orderBy de volta para ficarem na ordem correta
        orderBy("dataAvaliacao", "desc") 
      );

      const snapshot = await getDocs(q);
      
      const avaliacoes = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));

      return avaliacoes;

    } catch (error) {
      console.error("Erro ao buscar avaliações.", error);
      return [];
    }
  }

  async getAvaliacoesByUser(user) {
    try {
      const q = query(
        collection(db, this.collectionName),
        where("userId", "==", user.uid),
        orderBy("dataAvaliacao", "desc")
      );

      const snapshot = await getDocs(q);
      
      const avaliacoes = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));

      return avaliacoes;

    } catch (error) {
      console.error("Erro ao buscar avaliações do usuário.", error);
      return [];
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