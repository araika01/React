import {
  createContext,
  useEffect,
  useState,
  useCallback,
  useMemo,
} from "react";

import {
  registerUser,
  loginUser,
  loginWithGoogle,
  logoutUser,
  subscribeToAuth,
  getAuthError,
} from "../services/authService";

export const AuthContext = createContext(null);

function formatUser(user) {
  if (!user) return null;

  return {
    uid: user.uid,
    email: user.email,
    displayName: user.displayName,
    photoURL: user.photoURL,
    provider: user.providerData[0]?.providerId,
    createdAt: user.metadata.creationTime,
    lastLogin: user.metadata.lastSignInTime,
  };
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [authError, setAuthError] = useState(null);

  useEffect(() => {
    const unsubscribe = subscribeToAuth(
      (firebaseUser) => {
        setUser(formatUser(firebaseUser));
        setLoading(false);
        setAuthError(null);
      },
      (error) => {
        setAuthError(getAuthError(error));
        setLoading(false);
      }
    );

    return unsubscribe;
  }, []);

  const signup = useCallback(
    async (name, email, password) => {
      const firebaseUser = await registerUser(
        name,
        email,
        password
      );

      setUser(formatUser(firebaseUser));
    },
    []
  );

  const login = useCallback(
    async (email, password) => {
      const firebaseUser = await loginUser(
        email,
        password
      );

      setUser(formatUser(firebaseUser));
    },
    []
  );

  const googleLogin = useCallback(async () => {
    const firebaseUser = await loginWithGoogle();

    setUser(formatUser(firebaseUser));
  }, []);

  const logout = useCallback(async () => {
    await logoutUser();
    setUser(null);
  }, []);

  const value = useMemo(
    () => ({
      user,
      loading,
      authError,
      isAuthenticated: Boolean(user),
      signup,
      login,
      googleLogin,
      logout,
    }),
    [
      user,
      loading,
      authError,
      signup,
      login,
      googleLogin,
      logout,
    ]
  );

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}