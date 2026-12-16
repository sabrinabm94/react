import {
    getStorage,
    getDownloadURL,
    ref,
    uploadBytes,
} from "firebase/storage";
import app from "./firebase-app";

export const storage = getStorage(app);
export { getDownloadURL, ref, uploadBytes };
