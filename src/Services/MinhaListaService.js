const MINHA_LISTA_KEY = 'minhaListaLocal';

const getLista = () => {
  const lista = localStorage.getItem(MINHA_LISTA_KEY);
  return lista ? JSON.parse(lista) : [];
};

const salvarLista = (lista) => {
  localStorage.setItem(MINHA_LISTA_KEY, JSON.stringify(lista));
};
const adicionarItem = (id, tipo) => {
  const lista = getLista();
  
  const itemExiste = lista.find(item => item.id === id && item.tipo === tipo);
  
  if (!itemExiste) {
    lista.push({ id, tipo });
    salvarLista(lista);
    return true;
  }
  return false; 
};

const removerItem = (id) => {
  let lista = getLista();
  lista = lista.filter(item => item.id !== id);
  salvarLista(lista);
};
const verificarItem = (id) => {
  const lista = getLista();
  return !!lista.find(item => item.id === id);
};
export const MinhaListaLocalService = {
  getLista,
  adicionarItem,
  removerItem,
  verificarItem
};