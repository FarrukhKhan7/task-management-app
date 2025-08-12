import { useContext, useState, useEffect, createContext } from "react";
import type { ReactNode } from "react";
import { doc, setDoc, serverTimestamp, onSnapshot, getDocs, query, collection, where } from 'firebase/firestore';
import { auth, db } from '../firebase';
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  sendPasswordResetEmail,
  updateProfile,
  onAuthStateChanged
} from "firebase/auth";
import type { User as FirebaseUser } from "firebase/auth";


interface AuthProviderProps {
  children: ReactNode;
}
// Context types
interface AuthContextType {
  currentUser: FirebaseUser | null;
  login: (email: string, password: string) => Promise<FirebaseUser>;
  signup: (name: string, email: string, password: string) => Promise<any>;
  logout: () => Promise<void>;
  resetPassword: (email: string) => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used within AuthProvider");
  return context;
}

export function AuthProvider({ children }: AuthProviderProps) {
  const [currentUser, setCurrentUser] = useState<FirebaseUser | null>(null);
  const [loading, setLoading] = useState(true);

  // Default role for new users
  const role = "user";

  async function signup(name: string, email: string, password: string) {
    try {
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      await updateProfile(userCredential.user, { displayName: name });
      await setDoc(doc(db, "users", userCredential.user.uid), {
        name,
        email,
        role,
        createdAt: serverTimestamp(),
      });
      return userCredential;
    } catch (error) {
      // Rollback: Delete Auth user if Firestore fails
      if (auth.currentUser) await auth.currentUser.delete();
      throw error;
    }
  }

  async function login(email: string, password: string) {
    const userQuery = await getDocs(
      query(collection(db, "users"), where("email", "==", email))
    );

    if (userQuery.empty) {
      throw new Error("User not found");
    }
    const userData = userQuery.docs[0].data();
    if (userData.disabled) {
      throw new Error("Account disabled. Contact support.");
    }
    const cred = await signInWithEmailAndPassword(auth, email, password);
    return cred.user;
  }

  function logout() {
    return signOut(auth);
  }

  function resetPassword(email: string) {
    return sendPasswordResetEmail(auth, email);
  }

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, user => {
      setCurrentUser(user);
      setLoading(false);
    });
    return unsubscribe;
  }, []);

  // Signing out User when deleted/disabled
  useEffect(() => {
    if (!currentUser) return;

    const disabledDocRef = doc(db, "disabledUsers", currentUser.uid);
    const unsubscribe = onSnapshot(disabledDocRef, (docSnap) => {
      if (docSnap.exists()) {
        signOut(auth).then(() => {
          window.location.reload();
        });
      }
    });

    return unsubscribe;
  }, [currentUser]);

  const value: AuthContextType = {
    currentUser,
    login,
    signup,
    logout,
    resetPassword
  };

  return (
    <AuthContext.Provider value={value}>
      {!loading && children}
    </AuthContext.Provider>
  );
}