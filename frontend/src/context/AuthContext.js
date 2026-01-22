import React, { createContext, useContext, useState, useEffect } from "react";
import mockApi from "@/services/mockApi";

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within AuthProvider");
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check for saved auth data
    const savedToken = localStorage.getItem("navya-token");
    const savedUser = localStorage.getItem("navya-user");
    
    if (savedToken && savedUser) {
      setToken(savedToken);
      setUser(JSON.parse(savedUser));
    }
    setLoading(false);
  }, []);

  const login = async (email, password) => {
    try {
      const response = await mockApi.login(email, password);
      if (response.success) {
        setToken(response.data.token);
        setUser(response.data.user);
        localStorage.setItem("navya-token", response.data.token);
        localStorage.setItem("navya-user", JSON.stringify(response.data.user));
        return { success: true };
      }
      return { success: false, message: "Login failed" };
    } catch (error) {
      return { success: false, message: error.message };
    }
  };

  const signup = async (userData) => {
    try {
      const response = await mockApi.signup(userData);
      if (response.success) {
        setToken(response.data.token);
        setUser(response.data.user);
        localStorage.setItem("navya-token", response.data.token);
        localStorage.setItem("navya-user", JSON.stringify(response.data.user));
        return { success: true };
      }
      return { success: false, message: "Signup failed" };
    } catch (error) {
      return { success: false, message: error.message };
    }
  };

  const logout = () => {
    setToken(null);
    setUser(null);
    localStorage.removeItem("navya-token");
    localStorage.removeItem("navya-user");
    // Cart will be cleared by CartContext when it detects user logged out
  };

  const isAuthenticated = () => {
    return !!token;
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        loading,
        login,
        signup,
        logout,
        isAuthenticated
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};
