import { createContext, useState } from "react";

export const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [accessToken, setAccessToken] = useState(sessionStorage.getItem("accessToken") || null);
  const [firstName, setFirstName] = useState(sessionStorage.getItem("firstName") || null);
  const [userId, setUserId] = useState(sessionStorage.getItem("userId") || null);

  const saveAccessToken = (token, firstName, userId) => {
    setAccessToken(token);
    setFirstName(firstName);
    setUserId(userId);
    sessionStorage.setItem("accessToken", token);
    sessionStorage.setItem("firstName", firstName);
    sessionStorage.setItem("userId", userId);
  };
  const clearAccessToken = () => {
    setAccessToken(null);
    sessionStorage.removeItem("accessToken");
  };

  return <AuthContext.Provider value={{ accessToken, saveAccessToken, clearAccessToken, userId, firstName }}>
    {children}
  </AuthContext.Provider>;
}
