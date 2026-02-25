import keycloak from "@/helpers/keycloak";
import { useEffect, useState } from "react";

export function useKeycloak() {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const init = async () => {
      try {
        const authenticated = await keycloak.init({
          onLoad: "check-sso",
          pkceMethod: "S256",
          checkLoginIframe: false,
        });

        if (!authenticated) {
          // если реально нет сессии — сразу логиним
          await keycloak.login();
          return;
        }
      } catch (err) {
        console.error("Keycloak init failed:", err);
      } finally {
        setReady(true);
      }
    };

    init();
  }, []);

  return {
    ready,
    keycloak,
  };
}
