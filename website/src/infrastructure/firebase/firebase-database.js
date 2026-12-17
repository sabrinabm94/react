import {
    getDatabase,
    child,
    set,
    push,
    get,
    remove,
    ref as databaseRef,
} from "firebase/database";
import app from "@/infrastructure/firebase/firebase-app";

export const db = getDatabase(app);
export { databaseRef, child, set, push, get, remove };
