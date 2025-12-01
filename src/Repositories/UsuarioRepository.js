import { db } from '../firebase'; 
import { addDoc, setDoc, collection, deleteDoc, doc, getDocs, query, where, getDoc,updateDoc,increment } from 'firebase/firestore';

class UsuarioRepository {
  constructor() {
    this.collectionName = "users";
    this.collectionPerfilName = "perfis";
  }

  async findUsuario(usuarioId) {
    console.log(`[UsuarioRepository] Buscando usuário: ${usuarioId}`);
    try {
      const docRef = doc(db, this.collectionName, usuarioId);
      const docSnap = await getDoc(docRef);

      if (docSnap.exists()) {
        console.log("[UsuarioRepository] Encontrado pelo ID do documento.");
        return { uid: docSnap.id, ...docSnap.data() };
      }

      console.log("[UsuarioRepository] Não achou pelo Doc ID. Tentando buscar pelo campo 'uid'...");
      const q = query(
        collection(db, this.collectionName), 
        where("uid", "==", usuarioId)
      );
      const querySnapshot = await getDocs(q);

      if (!querySnapshot.empty) {
        console.log("[UsuarioRepository] Encontrado pelo campo 'uid'.");
        const userDoc = querySnapshot.docs[0];
        return { uid: userDoc.id, ...userDoc.data() };
      }

      console.log("[UsuarioRepository] FALHA TOTAL. Usuário não existe na coleção 'users'.");
      return null;

    } catch (error) {
      console.error(`Erro ao buscar usuário ${usuarioId}`, error);
      throw error;
    }
  }

  async addUsuario(user, nome, email) {
    try {
      await setDoc(doc(db, this.collectionName, user.uid), {
        uid: user.uid,
        nomeCompleto: nome,
        email: email,
        dataRegistro: new Date()
      });
      return true;
    } catch (error) {
      console.error(`Erro ao criar usuário ${user.uid}`, error);
      throw error;
    }
  }

  async addPerfil(user, perfilNome, imagePath = null) {
    try {
      const novoPerfilData = {
        userId: user.uid,
        perfil: perfilNome,
        nome: perfilNome,
        dataRegistro: new Date(),
        imagePath: imagePath
      }
      
      const docRef = await addDoc(collection(db, this.collectionPerfilName), novoPerfilData);
      
      const perfilCriado = {
          id: docRef.id,
          ...novoPerfilData
      };

      console.log(`Novo perfil ${perfilCriado.id} criado para o usuário ${user.uid}`);
      
      return perfilCriado;
    } catch (error) {
      console.error(`Erro ao criar usuário ${user.uid}`, error);
      throw error;
    }
  }

  async removePerfil(perfilId) {
   try {
      const docRef = doc(db, this.collectionPerfilName, perfilId);
      await deleteDoc(docRef);
      console.log(`Perfil (Documento: ${perfilId}) removido.`);
      return true;
    } catch (error) {
      console.error(`Erro ao remover o perfil ${perfilId}`, error);
      throw error;
    }
  }

  async getPerfisByUser(user) {
    try {
      const uid = user.uid || user.id;
      
      const q = query(
        collection(db, this.collectionPerfilName),
        where("userId", "==", uid)
      );

      const snapshot = await getDocs(q);

      const perfisList = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data() 
      }));

      return perfisList;

    } catch (error) {
      console.error(`Erro ao recuperar perfis`, error);
      throw error;
    }
  }

  async getPerfilPrincipal(userId) {
    try {
      const q = query(
        collection(db, this.collectionPerfilName),
        where("userId", "==", userId)
      );
      const snapshot = await getDocs(q);

      if (snapshot.empty) {
        console.log(`Nenhum perfil encontrado para o usuário ${userId}`);
        return null;
      }
  
      const doc = snapshot.docs[0];
      return { id: doc.id, ...doc.data() };

    } catch (error) {
      console.error(`Erro ao buscar perfil principal para ${userId}`, error);
      throw error;
    }
  }
  async adicionarPontos(userId, pontos) {
    try {
      const userRef = doc(db, this.collectionName, userId);
      
      await updateDoc(userRef, {
        pontos: increment(pontos)
      });

      console.log(`Adicionado ${pontos} pontos para o usuário ${userId}`);
      return true;
    } catch (error) {
      console.error("Erro ao adicionar pontos:", error);
      return false;
    }
  }
}

const usuarioRepository = new UsuarioRepository();
export default usuarioRepository;