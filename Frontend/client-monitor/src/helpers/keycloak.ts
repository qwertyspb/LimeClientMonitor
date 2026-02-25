import Keycloak from "keycloak-js";

const keycloak = new Keycloak({
  url: "http://localhost:6380",
  realm: "lime-local",
  clientId: "lime-client-monitor-spa",
});

export default keycloak;
