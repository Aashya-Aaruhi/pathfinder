import { createContext, useContext, useState, useEffect } from "react";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const stored = localStorage.getItem("pf_user");
    if (stored) setUser(JSON.parse(stored));
  }, []);

  const signup = (name, email, password) => {
    const users = JSON.parse(localStorage.getItem("pf_users") || "[]");
    const exists = users.find((u) => u.email === email);
    if (exists) return { success: false, message: "Email already registered!" };
    const newUser = { name, email, password };
    users.push(newUser);
    localStorage.setItem("pf_users", JSON.stringify(users));
    localStorage.setItem("pf_user", JSON.stringify({ name, email }));
    setUser({ name, email });
    return { success: true };
  };

  const login = (email, password) => {
    const users = JSON.parse(localStorage.getItem("pf_users") || "[]");
    const found = users.find((u) => u.email === email && u.password === password);
    if (!found) return { success: false, message: "Invalid email or password!" };
    localStorage.setItem("pf_user", JSON.stringify({ name: found.name, email }));
    setUser({ name: found.name, email });
    return { success: true };
  };

  const logout = () => {
    localStorage.removeItem("pf_user");
    setUser(null);
  };

  const saveResult = (scores, career) => {
    localStorage.setItem("pf_result", JSON.stringify({ scores, career, date: new Date().toISOString() }));
  };

  const getResult = () => {
    const r = localStorage.getItem("pf_result");
    return r ? JSON.parse(r) : null;
  };

  return (
    <AuthContext.Provider value={{ user, signup, login, logout, saveResult, getResult }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);