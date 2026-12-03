import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  updateProfile,
  GoogleAuthProvider,
  signInWithPopup,
  onAuthStateChanged,
  setPersistence,
  browserLocalPersistence,
} from "firebase/auth";

import { auth } from "./firebase";

const googleProvider = new GoogleAuthProvider();

googleProvider.setCustomParameters({
  prompt: "select_account",
});

export async function loginWithGoogle() {
  await setPersistence(
    auth,
    browserLocalPersistence
  );

  const credential = await signInWithPopup(
    auth,
    googleProvider
  );

  return credential.user;
}

export async function registerUser(
  name,
  email,
  password
) {
  await setPersistence(
    auth,
    browserLocalPersistence
  );

  const credential =
    await createUserWithEmailAndPassword(
      auth,
      email,
      password
    );

  await updateProfile(credential.user, {
    displayName: name,
  });

  return credential.user;
}

export async function loginUser(email, password) {
  await setPersistence(
    auth,
    browserLocalPersistence
  );

  const credential =
    await signInWithEmailAndPassword(
      auth,
      email,
      password
    );

  return credential.user;
}

export async function logoutUser() {
  await signOut(auth);
}

export function subscribeToAuth(callback, onError) {
  return onAuthStateChanged(
    auth,
    callback,
    onError
  );
}

export function getAuthError(error) {
  const messages = {
    "auth/popup-closed-by-user":
        "Google sign-in was cancelled.",

    "auth/popup-blocked":
        "Please allow pop-ups in your browser.",

    "auth/unauthorized-domain":
        "This domain is not authorized in Firebase.",

    "auth/account-exists-with-different-credential":
        "Please sign in using your original login method.",

    "auth/email-already-in-use":
      "This email is already registered.",

    "auth/invalid-email":
      "Please enter a valid email address.",

    "auth/weak-password":
      "Your password is too weak.",

    "auth/invalid-credential":
      "Incorrect email or password.",

    "auth/user-not-found":
      "Incorrect email or password.",

    "auth/wrong-password":
      "Incorrect email or password.",

    "auth/network-request-failed":
      "Network error. Check your connection.",

    "auth/too-many-requests":
      "Too many attempts. Please try again later.",

    "auth/operation-not-allowed":
      "Email authentication is not enabled.",
  };

  return (
    messages[error.code] ||
    "Something went wrong. Please try again."
  );
}