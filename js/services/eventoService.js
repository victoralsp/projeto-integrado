import { db } from "./firebase.js";
import {
  collection,
  addDoc,
  getDocs,
  query,
  orderBy,
  limit,
  where,
  serverTimestamp,
} from "https://www.gstatic.com/firebasejs/11.4.0/firebase-firestore.js";
import { formatarDataBrasileira } from "../utils/formatters.js";

const COLECAO_POSTAGENS = "postagens";
const CLOUDINARY_URL = "https://api.cloudinary.com/v1_1/dirywq3hx/image/upload";
const CLOUDINARY_PRESET = "imagens-eventos";

/**
 * Faz upload de uma imagem para o Cloudinary.
 * @param {File} file
 * @returns {Promise<string>} URL segura da imagem
 */
async function uploadImagem(file) {
  const formData = new FormData();
  formData.append("file", file);
  formData.append("upload_preset", CLOUDINARY_PRESET);

  const response = await fetch(CLOUDINARY_URL, { method: "POST", body: formData });

  if (!response.ok) {
    throw new Error(`Upload falhou com status ${response.status}`);
  }

  const dados = await response.json();
  if (!dados.secure_url) {
    throw new Error("Cloudinary não retornou uma URL válida.");
  }

  return dados.secure_url;
}

/**
 * Publica um novo evento no Firestore, fazendo upload da imagem antes.
 * @param {{ titulo, descricao, data, local, categoria, horario }} dadosEvento
 * @param {File} imagemFile
 * @param {string} criadorUid
 * @returns {Promise<import("firebase/firestore").DocumentReference>}
 */
export async function publicarEvento(dadosEvento, imagemFile, criadorUid) {
  const imagemUrl = await uploadImagem(imagemFile);

  const docRef = await addDoc(collection(db, COLECAO_POSTAGENS), {
    titulo: dadosEvento.titulo,
    descricao: dadosEvento.descricao,
    data: formatarDataBrasileira(dadosEvento.data),
    local: dadosEvento.local,
    categoria: dadosEvento.categoria,
    horario: dadosEvento.horario,
    criadorUid,
    criadoEm: serverTimestamp(),
    imagemUrl,
  });

  return docRef;
}

/**
 * Busca os N eventos mais recentes do Firestore.
 * @param {number} [quantidade=3]
 * @returns {Promise<Array<object>>}
 */
export async function buscarUltimosEventos(quantidade = 3) {
  const q = query(
    collection(db, COLECAO_POSTAGENS),
    orderBy("criadoEm", "desc"),
    limit(quantidade)
  );
  const snapshot = await getDocs(q);
  return snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
}

/**
 * Busca todos os eventos publicados.
 * @returns {Promise<Array<object>>}
 */
export async function buscarTodosEventos() {
  const snapshot = await getDocs(collection(db, COLECAO_POSTAGENS));
  return snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
}

/**
 * Busca todos os eventos publicados por um usuário específico.
 * @param {string} uid
 * @returns {Promise<Array<object>>}
 */
export async function buscarEventosPorUsuario(uid) {
  const q = query(collection(db, COLECAO_POSTAGENS), where("criadorUid", "==", uid));
  const snapshot = await getDocs(q);
  return snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
}
