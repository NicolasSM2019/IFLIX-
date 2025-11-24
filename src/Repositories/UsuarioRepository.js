import { db } from '../firebase'; 
import { addDoc, setDoc, collection, deleteDoc, doc, getDocs, query, where, getDoc } from 'firebase/firestore';

class UsuarioRepository {
  constructor() {
    this.collectionName = "users";
    this.collectionPerfilName = "perfis";
  }

  async findUsuario(usuarioId) {
    try {
      const docRef = doc(db, this.collectionName, usuarioId);
      const docSnap = await getDoc(docRef);
      return docSnap.exists() ? docSnap.data() : null; 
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
      };
      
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
      const q = query(
        collection(db, this.collectionPerfilName),
        where("userId", "==", user.uid)
      );

      const snapshot = await getDocs(q);

      const perfisList = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data() 
      }));

      console.log(`Perfis encontrados para ${user.uid}:`, perfisList);
      return perfisList;

    } catch (error) {
      console.error(`Erro ao recuperar perfils do usuário ${user.uid}`, error);
      throw error;
    }
  }
}

const usuarioRepository = new UsuarioRepository();
export default usuarioRepository;