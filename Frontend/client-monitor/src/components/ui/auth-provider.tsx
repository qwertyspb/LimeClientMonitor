"use client";

import keycloak from "@/helpers/keycloak";
import {
  createContext,
  useContext,
  useEffect,
  useState,
  ReactNode,
} from "react";

type AuthContextType = {
  initialized: boolean;
  authenticated: boolean;
  login: () => void;
  logout: () => void;
  token?: string;
};

const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [initialized, setInitialized] = useState(false);
  const [authenticated, setAuthenticated] = useState(false);

  useEffect(() => {
    const init = async () => {
      try {
        const auth = await keycloak.init({
          onLoad: "check-sso",
          pkceMethod: "S256",
          checkLoginIframe: false,
        });

        if (!auth) {
          await keycloak.login();
          return;
        }

        setAuthenticated(true);

        keycloak.onTokenExpired = async () => {
          try {
            await keycloak.updateToken(30);
          } catch {
            logout();
          }
        };
      } catch (e) {
        console.error("Аутентификация не удалась:", e);
      } finally {
        setInitialized(true);
      }
    };

    init();
  }, []);

  const login = () => keycloak.login({ redirectUri: window.location.origin });

  const logout = () => keycloak.logout({ redirectUri: window.location.origin });

  return (
    <AuthContext.Provider
      value={{
        initialized,
        authenticated,
        login,
        logout,
        token: keycloak.token,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth должен использоваться внутри AuthProvider");
  }
  return context;
};
