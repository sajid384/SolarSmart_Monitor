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
        
        try {
          const userDocPromise = getDoc(userDocRef).catch(error => {
            errorEmitter.emit('permission-error', new FirestorePermissionError({
              path: userDocRef.path,
              operation: 'get',
            }));
            throw error; // Re-throw to be caught by the outer try-catch
          });

          const adminRoleDocPromise = getDoc(adminRoleRef).catch(error => {
             errorEmitter.emit('permission-error', new FirestorePermissionError({
              path: adminRoleRef.path,
              operation: 'get',
            }));
            throw error; // Re-throw
          });

          const [userDoc, adminRoleDoc] = await Promise.all([
            userDocPromise,
            adminRoleDocPromise
          ]);
          
          const userRole = adminRoleDoc.exists() ? 'Admin' : 'User';
          setIsAdmin(adminRoleDoc.exists());

          if (userDoc.exists()) {
            const userData = userDoc.data();
            setUser({
              uid: firebaseUser.uid,
              email: firebaseUser.email,
              name: userData.name || 'User',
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
        } catch (error) {
          // Errors are already emitted, but we can log a generic message for debugging if needed.
          // console.error("Error during user data fetching process:", error);
          
          // Set a basic user state to avoid crashing the app
           setUser({
            uid: firebaseUser.uid,
            email: firebaseUser.email,
            name: firebaseUser.displayName || 'User',
            role: 'User', // Default to 'User' on error
          });
          setIsAdmin(false);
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
