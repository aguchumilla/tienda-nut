import { useEffect, useState } from "react";
import {
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signOut,
} from "firebase/auth";
import { doc, getDoc } from "firebase/firestore";
import { auth, db } from "../firebase/config";
import { AuthContext } from "./authContext";

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [authError, setAuthError] = useState(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      setAuthError(null);

      try {
        if (!currentUser) {
          setUser(null);
          return;
        }

        const userDoc = await getDoc(doc(db, "usuarios", currentUser.uid));
        const rol =
          userDoc.exists() && userDoc.data().rol === "admin" ? "admin" : "user";

        setUser({ ...currentUser, rol });
      } catch (error) {
        setUser(null);
        setAuthError(error);
      } finally {
        setLoading(false);
      }
    });

    return unsubscribe;
  }, []);

  const signup = (email, password) =>
    createUserWithEmailAndPassword(auth, email, password);

  const login = (email, password) =>
    signInWithEmailAndPassword(auth, email, password);

  const logout = () => signOut(auth);

  return (
    <AuthContext.Provider
      value={{ user, loading, authError, signup, login, logout }}
    >
      {children}
    </AuthContext.Provider>
  );
}
