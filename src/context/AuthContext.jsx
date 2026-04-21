import { createContext, useEffect, useMemo, useState } from "react";

export const AuthContext = createContext(null);

const AUTH_STORAGE_KEY = "moviework-user";

export const DEMO_CREDENTIALS = {
  email: "demo@moviework.com",
  password: "Movie@123"
};

function getStoredUser() {
  try {
    const rawUser = window.localStorage.getItem(AUTH_STORAGE_KEY);
    return rawUser ? JSON.parse(rawUser) : null;
  } catch (error) {
    return null;
  }
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => getStoredUser());

  useEffect(() => {
    if (user) {
      window.localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(user));
      return;
    }

    window.localStorage.removeItem(AUTH_STORAGE_KEY);
  }, [user]);

  const login = ({ email, password }) => {
    const normalizedEmail = email.trim().toLowerCase();

    if (
      normalizedEmail !== DEMO_CREDENTIALS.email ||
      password !== DEMO_CREDENTIALS.password
    ) {
      throw new Error("Use the fixed demo email and password shown below.");
    }

    const authenticatedUser = {
      email: DEMO_CREDENTIALS.email,
      name: "Demo User"
    };

    setUser(authenticatedUser);
    return authenticatedUser;
  };

  const logout = () => setUser(null);

  const value = useMemo(
    () => ({
      user,
      isAuthenticated: Boolean(user),
      login,
      logout,
      demoCredentials: DEMO_CREDENTIALS
    }),
    [user]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
