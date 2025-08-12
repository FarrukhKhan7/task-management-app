// hooks/useUserRole.js
import { useState, useEffect } from 'react';
import { doc, onSnapshot } from 'firebase/firestore';
import { auth, db } from '../firebase';

export default function useUserRole() {
  const user = auth.currentUser;
  const [role, setRole] = useState(null);
  const [name, setName] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) {
      setLoading(false);
      return;
    }
    const userDocRef = doc(db, "users", user.uid);
    const unsubscribe = onSnapshot(userDocRef, (doc) => {
      if (doc.exists()) {
        const data = doc.data();
        setRole(data?.role);
        setName(data?.name);
      }
      setLoading(false);
    });
    return () => unsubscribe();
  }, [user?.uid]);

  return { role, name, loading };
}