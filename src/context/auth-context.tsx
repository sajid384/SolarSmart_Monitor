
"use client";

import { createContext, useEffect, useState, ReactNode } from "react";
import { User, onAuthStateChanged } from "firebase/auth";
import { doc, getDoc } from "firebase/firestore";
import { useAuth as useFirebaseAuth, useFirestore } from "@/firebase";
import type { UserProfile } from "@/lib/types";
import { errorEmitter } from "@/firebase/error-emitter";
import { FirestorePermissionError } from "@/firebase/errors";

interface AuthContextType {
  user: UserProfile | null;
  loading: boolean;
  isAdmin: boolean;
}

export const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const [isAdmin, setIsAdmin] = useState(false);
  const auth = useFirebaseAuth();
  const db = useFirestore();

  useEffect(() => {
    if (!auth || !db) {
      setLoading(false);
      return;
    };

    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser: User | null) => {
      if (firebaseUser) {
        const userDocRef = doc(db, "users", firebaseUser.uid);
        const adminRoleRef = doc(db, "roles_admin", firebaseUser.uid);
        
        let userDocExists = false;
        let userDocData: any = {};
        let adminRoleDocExists = false;

        try {
          const userDoc = await getDoc(userDocRef);
          userDocExists = userDoc.exists();
          if (userDocExists) {
            userDocData = userDoc.data();
          }
        } catch (error) {
            errorEmitter.emit('permission-error', new FirestorePermissionError({
              path: userDocRef.path,
              operation: 'get',
            }));
            // Fallback to basic user profile on error
            setUser({
              uid: firebaseUser.uid,
              email: firebaseUser.email,
              name: firebaseUser.displayName || 'User',
              role: 'User',
            });
            setIsAdmin(false);
            setLoading(false);
            return;
        }

        try {
            const adminRoleDoc = await getDoc(adminRoleRef);
            adminRoleDocExists = adminRoleDoc.exists();
        } catch (error) {
            errorEmitter.emit('permission-error', new FirestorePermissionError({
              path: adminRoleRef.path,
              operation: 'get',
            }));
             // Assume not an admin on error
             adminRoleDocExists = false;
        }

        const userRole = adminRoleDocExists ? 'Admin' : 'User';
        setIsAdmin(adminRoleDocExists);

        if (userDocExists) {
          setUser({
            uid: firebaseUser.uid,
            email: firebaseUser.email,
            name: userDocData.name || 'User',
            role: userRole,
          });
        } else {
          // This case might indicate a missing user profile document.
          // For now, we'll create a default user profile object.
          setUser({
            uid: firebaseUser.uid,
            email: firebaseUser.email,
            name: firebaseUser.displayName || 'User',
            role: userRole,
          });
        }

      } else {
        setUser(null);
        setIsAdmin(false);
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, [auth, db]);

  const value = { user, loading, isAdmin };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
