class UsuarioRepository {
  constructor() {
    this.localStorageKey = "perfis";
  }

  
  getPerfisByUser(userId) {
    const all = JSON.parse(localStorage.getItem(this.localStorageKey)) || [];
    return all.filter((perfil) => perfil.userId === userId);
  }

  
  addPerfil(user, nome, imagemUrl = "") {
    const all = JSON.parse(localStorage.getItem(this.localStorageKey)) || [];

    const novoPerfil = {
      id: Date.now().toString(),
      userId: user.uid,
      nome,
      imagemUrl,
      dataRegistro: new Date().toISOString(),
    };

    all.push(novoPerfil);
    localStorage.setItem(this.localStorageKey, JSON.stringify(all));
    return novoPerfil;
  }

  removePerfil(perfilId) {
    const all = JSON.parse(localStorage.getItem(this.localStorageKey)) || [];
    const atualizados = all.filter((p) => p.id !== perfilId);
    localStorage.setItem(this.localStorageKey, JSON.stringify(atualizados));
    return true;
  }
}

const usuarioRepository = new UsuarioRepository();
export default usuarioRepository;
