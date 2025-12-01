import { db } from '../firebase'; 
import { addDoc, collection, deleteDoc, doc, getDocs, query, where } from 'firebase/firestore';
import usuarioRepository from './UsuarioRepository'; // Importe o repositório de usuário

class CurtidasFilmeRepository {
  
  constructor() {
    this.collectionName = "curtidas_filme";
  }

  // --- FUNÇÃO UNIFICADA (DADOS + PONTOS) ---
  async addCurtida(filme, perfil, user) {
    try {
      // 1. Verifica se já curtiu
      const curtidaId = await this.wasCurtida(filme, user);
      if(curtidaId){
        console.log(`Filme ${filme.id} já foi curtido.`);
        return curtidaId;
      }
      
      // 2. Salva no Firebase
      const docRef = await addDoc(collection(db, this.collectionName), {
        filmeId: filme.id,
        userId: user.uid,
        perfilId: perfil.id,
        tipo: filme.tipo || filme.media_type, 
        filme: filme, 
        dataCurtida: new Date()
      });

      // 3. ADICIONA OS PONTOS (+5)
      await usuarioRepository.adicionarPontos(user.uid, 5);

      console.log(`Curtida ${docRef.id} adicionada ao filme ${filme.id} pelo usuário ${user.uid}`);
      return docRef.id;

    } catch (error) {
      console.error(`Erro em adicionar curtida no filme ${filme.id}`, error);
      throw error;
    }
  }

  // --- FUNÇÃO DE REMOVER (ATUALIZADA PARA TIRAR PONTOS) ---
  // Agora recebe (filme, perfil, user) para garantir que apaga o certo e tira ponto do usuário certo
  async removeCurtida(filme, perfil, user) {
    try {
      const filmeId = Number(filme.id);
      
      // Busca o documento exato
      const q = query(
          collection(db, this.collectionName),
          where("userId", "==", user.uid),
          where("perfilId", "==", perfil.id),
          where("filmeId", "==", filmeId)
      );

      const snapshot = await getDocs(q);

      if (snapshot.empty) {
        console.log("Curtida não encontrada para remover.");
        return false;
      }

      // Deleta
      const deletePromises = snapshot.docs.map(documento => 
        deleteDoc(doc(db, this.collectionName, documento.id))
      );
      await Promise.all(deletePromises);

      // --- REMOVE OS PONTOS (-5) ---
      await usuarioRepository.adicionarPontos(user.uid, -5);

      console.log(`Curtida removida do filme ${filmeId}`);
      return true;
    } catch (error) {
      console.error("Erro ao remover curtida:", error);
      return false;
    }
  }

  async wasCurtida(filme, user) {
    try {
      const filmeId = Number(filme.id);
      const q = query(
          collection(db, this.collectionName),
          where("userId", "==", user.uid),
          where("filmeId", "==", filmeId)
      );

      const snapshot = await getDocs(q);

      if (snapshot.empty) {
        // console.log(`Usuario ${user.uid} Não curtiu filme ${filme.id}`);
        return null; 
      } else {
        const curtidaId = snapshot.docs[0].id;
        // console.log(`Curtida do ${user.uid} no filme ${filme.id}: ${curtidaId}`);
        return curtidaId; 
      }

    } catch (error) {
      console.error(`Erro ao buscar curtida do ${user.uid} no filme ${filme.id}.`, error);
      return null; 
    }
  }

  async getFilmesCurtidosByUserPerfil(user, perfil) {
    try {
      const q = query(
        collection(db, this.collectionName),
        where("userId", "==", user.uid),
        where("perfilId", "==", perfil.id)
      );

      const snapshot = await getDocs(q);
      const filmes = snapshot.docs.map(doc => doc.data().filme);
      return filmes.filter(Boolean); 

    } catch (error) {
      console.error(`Erro ao buscar curtidas do perfil ${perfil.id} para o usuário ${user.uid}.`, error);
      return [];
    }
  }

  async getFilmesCurtidosByUser(user) {
    try {
      const q = query(
        collection(db, this.collectionName),
        where("userId", "==", user.uid)
      );

      const snapshot = await getDocs(q);
      const filmeIds = snapshot.docs.map(doc => doc.data().filmeId);
      return filmeIds;

    } catch (error) {
      console.error(`Erro ao buscar todas as curtidas do usuário ${user.uid}.`, error);
      return [];
    }
  }

  async getCurtidasByFilmeCount(filmeId) {
    try {
      const q = query(
        collection(db, this.collectionName),
        where("filmeId", "==", filmeId)
      );
      const snapshot = await getDocs(q);
      return snapshot.size; 

    } catch (error) {
      console.error(`Erro ao contar curtidas para o filme ${filmeId}.`, error);
      return 0;
    }
  }
}

const curtidasFilmeRepository = new CurtidasFilmeRepository();
export default curtidasFilmeRepository;