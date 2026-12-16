import {
    getAuth,
    signInWithEmailAndPassword,
    signOut,
    onAuthStateChanged,
} from "firebase/auth";
import app from "./firebase-app";

export const auth = getAuth(app);
export { signInWithEmailAndPassword, signOut, onAuthStateChanged };
