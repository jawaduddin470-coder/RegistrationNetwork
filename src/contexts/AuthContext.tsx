"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import {
  onAuthStateChanged,
  signInWithPopup,
  GoogleAuthProvider,
  signOut,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  sendPasswordResetEmail,
  updateProfile,
} from "firebase/auth";
import { auth, db } from "@/firebase/config";
import { doc, getDoc, setDoc } from "firebase/firestore";
import { UserProfile } from "@/types";

// ─── Whitelisted admin email addresses ───────────────────────────────────────
export const ADMIN_EMAILS = [
  "admin1@registrationnetwork.in",
  "admin2@registrationnetwork.in",
];

// ─── Context interface ────────────────────────────────────────────────────────
interface AuthContextType {
  user: UserProfile | null;
  loading: boolean;
  loginWithGoogle: () => Promise<UserProfile | undefined>;
  loginWithEmail: (email: string, pass: string) => Promise<UserProfile | undefined>;
  registerWithEmail: (
    name: string,
    email: string,
    phone: string,
    pass: string
  ) => Promise<UserProfile | undefined>;
  sendPasswordReset: (email: string) => Promise<void>;
  completeOnboarding: (data: Partial<UserProfile>) => Promise<void>;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Helper function to fetch document with a 2s timeout so app never hangs
const getDocWithTimeout = async (docRef: any, timeoutMs = 2000) => {
  return Promise.race([
    getDoc(docRef),
    new Promise<null>((resolve) =>
      setTimeout(() => resolve(null), timeoutMs)
    ),
  ]);
};

// ─── Provider ────────────────────────────────────────────────────────────────
export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);

  // Firebase auth state observer — single source of truth
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(
      auth,
      async (firebaseUser) => {
        try {
          if (firebaseUser) {
            let userProfile: UserProfile | null = null;
            try {
              const docRef = doc(db, "users", firebaseUser.uid);
              const docSnap = (await getDocWithTimeout(docRef)) as any;

              if (docSnap && docSnap.exists()) {
                userProfile = docSnap.data() as UserProfile;
              } else {
                const role: UserProfile["role"] = ADMIN_EMAILS.includes(
                  firebaseUser.email || ""
                )
                  ? "admin"
                  : "customer";

                const newUser: UserProfile = {
                  uid: firebaseUser.uid,
                  email: firebaseUser.email || "",
                  displayName:
                    firebaseUser.displayName ||
                    firebaseUser.email?.split("@")[0] ||
                    "User",
                  role,
                  createdAt: Date.now(),
                  updatedAt: Date.now(),
                  profileCompleted: role === "admin" ? true : false,
                };

                setDoc(docRef, newUser).catch((err) =>
                  console.warn("Firestore user creation warning:", err)
                );
                userProfile = newUser;
              }
            } catch (err) {
              console.warn("Firestore fetch error/timeout, using instant fallback profile:", err);
              userProfile = {
                uid: firebaseUser.uid,
                email: firebaseUser.email || "",
                displayName:
                  firebaseUser.displayName ||
                  firebaseUser.email?.split("@")[0] ||
                  "User",
                role: ADMIN_EMAILS.includes(firebaseUser.email || "")
                  ? "admin"
                  : "customer",
                createdAt: Date.now(),
                updatedAt: Date.now(),
                profileCompleted: false,
              };
            }
            setUser(userProfile);
          } else {
            setUser(null);
          }
        } catch (err) {
          console.error("Auth state processing error:", err);
        } finally {
          setLoading(false);
        }
      },
      (error) => {
        console.error("Firebase Auth observer error:", error);
        setLoading(false);
      }
    );

    return () => unsubscribe();
  }, []);

  // ── Google Sign-In (Pure Popup — No Redirect Fallback Loop) ───────────────
  const loginWithGoogle = async (): Promise<UserProfile | undefined> => {
    const provider = new GoogleAuthProvider();
    provider.setCustomParameters({ prompt: "select_account" });

    const result = await signInWithPopup(auth, provider);
    if (result.user) {
      const firebaseUser = result.user;
      const role: UserProfile["role"] = ADMIN_EMAILS.includes(
        firebaseUser.email || ""
      )
        ? "admin"
        : "customer";

      const docRef = doc(db, "users", firebaseUser.uid);
      const docSnap = (await getDocWithTimeout(docRef).catch(() => null)) as any;

      let userProfile: UserProfile;
      if (docSnap && docSnap.exists()) {
        userProfile = docSnap.data() as UserProfile;
      } else {
        userProfile = {
          uid: firebaseUser.uid,
          email: firebaseUser.email || "",
          displayName:
            firebaseUser.displayName ||
            firebaseUser.email?.split("@")[0] ||
            "User",
          role,
          createdAt: Date.now(),
          updatedAt: Date.now(),
          profileCompleted: role === "admin" ? true : false,
        };
        setDoc(docRef, userProfile).catch((err) =>
          console.warn("Firestore setDoc warning:", err)
        );
      }
      setUser(userProfile);
      setLoading(false);
      return userProfile;
    }
  };

  // ── Email Sign-In ───────────────────────────────────────────────────────────
  const loginWithEmail = async (
    email: string,
    pass: string
  ): Promise<UserProfile | undefined> => {
    const credential = await signInWithEmailAndPassword(auth, email, pass);
    if (credential.user) {
      const firebaseUser = credential.user;
      const role: UserProfile["role"] = ADMIN_EMAILS.includes(
        firebaseUser.email || ""
      )
        ? "admin"
        : "customer";

      const docRef = doc(db, "users", firebaseUser.uid);
      const docSnap = (await getDocWithTimeout(docRef).catch(() => null)) as any;

      let userProfile: UserProfile;
      if (docSnap && docSnap.exists()) {
        userProfile = docSnap.data() as UserProfile;
      } else {
        userProfile = {
          uid: firebaseUser.uid,
          email: firebaseUser.email || "",
          displayName: firebaseUser.displayName || email.split("@")[0],
          role,
          createdAt: Date.now(),
          updatedAt: Date.now(),
          profileCompleted: role === "admin" ? true : false,
        };
      }
      setUser(userProfile);
      setLoading(false);
      return userProfile;
    }
  };

  // ── Email Registration ──────────────────────────────────────────────────────
  const registerWithEmail = async (
    name: string,
    email: string,
    phone: string,
    pass: string
  ): Promise<UserProfile | undefined> => {
    const userCredential = await createUserWithEmailAndPassword(
      auth,
      email,
      pass
    );
    const firebaseUser = userCredential.user;

    updateProfile(firebaseUser, { displayName: name }).catch((err) =>
      console.warn("updateProfile background warning:", err)
    );

    const newUser: UserProfile = {
      uid: firebaseUser.uid,
      email: firebaseUser.email || "",
      displayName: name,
      phoneNumber: phone,
      phone: phone,
      role: "customer",
      createdAt: Date.now(),
      updatedAt: Date.now(),
      profileCompleted: false,
    };

    setDoc(doc(db, "users", firebaseUser.uid), newUser).catch((err) =>
      console.warn("Firestore registration setDoc warning:", err)
    );
    setUser(newUser);
    setLoading(false);
    return newUser;
  };

  // ── Password Reset ──────────────────────────────────────────────────────────
  const sendPasswordReset = async (email: string) => {
    await sendPasswordResetEmail(auth, email);
  };

  // ── Complete Business Onboarding (Non-blocking instant state update) ──────
  const completeOnboarding = async (data: Partial<UserProfile>) => {
    if (!user) return;

    const updatedUser: UserProfile = {
      ...user,
      ...data,
      profileCompleted: true,
      updatedAt: Date.now(),
    };

    // Instantly update local React state so UI proceeds immediately
    setUser(updatedUser);

    // Save to Firestore in background without blocking the UI thread
    const docRef = doc(db, "users", user.uid);
    setDoc(docRef, updatedUser, { merge: true }).catch((err) =>
      console.warn("Firestore update profile warning:", err)
    );
  };

  // ── Sign Out ────────────────────────────────────────────────────────────────
  const logout = async () => {
    try {
      await signOut(auth);
      setUser(null);
    } catch (error) {
      console.error("Sign out error:", error);
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        loginWithGoogle,
        loginWithEmail,
        registerWithEmail,
        sendPasswordReset,
        completeOnboarding,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

// ─── Hook ─────────────────────────────────────────────────────────────────────
export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}
