import { auth } from "../services/firebase.js";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  sendPasswordResetEmail,
} from "https://www.gstatic.com/firebasejs/11.4.0/firebase-auth.js";
import { db } from "../services/firebase.js";
import { doc, setDoc, getDoc } from "https://www.gstatic.com/firebasejs/11.4.0/firebase-firestore.js";

/**
 * Cadastra um novo usuário com e-mail e senha e salva o displayName no Firestore.
 * @param {string} email
 * @param {string} senha
 * @param {string} displayName
 * @returns {Promise<import("firebase/auth").UserCredential>}
 */
export async function cadastrarUsuario(email, senha, displayName) {
  const userCredential = await createUserWithEmailAndPassword(auth, email, senha);
  const user = userCredential.user;

  await setDoc(doc(db, "users", user.uid), {
    email: user.email,
    displayName,
  });

  return userCredential;
}

/**
 * Autentica um usuário com e-mail e senha.
 * @param {string} email
 * @param {string} senha
 * @returns {Promise<import("firebase/auth").UserCredential>}
 */
export async function loginComEmail(email, senha) {
  return signInWithEmailAndPassword(auth, email, senha);
}

/**
 * Desloga o usuário autenticado.
 * @returns {Promise<void>}
 */
export async function logoutUsuario() {
  return signOut(auth);
}

/**
 * Envia um e-mail de redefinição de senha.
 * @param {string} email
 * @returns {Promise<void>}
 */
export async function redefinirSenha(email) {
  return sendPasswordResetEmail(auth, email);
}

/**
 * Busca os dados de um usuário no Firestore pelo UID.
 * @param {string} uid
 * @returns {Promise<object|null>} dados do usuário ou null se não encontrado
 */
export async function obterDadosUsuario(uid) {
  const docSnapshot = await getDoc(doc(db, "users", uid));
  return docSnapshot.exists() ? docSnapshot.data() : null;
}
