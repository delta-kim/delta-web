import { onRequestGet as __api__canisterId__js_onRequestGet } from "/Users/macbook/Documents/developer/web/delta-web/functions/api/[canisterId].js"

export const routes = [
    {
      routePath: "/api/:canisterId",
      mountPath: "/api",
      method: "GET",
      middlewares: [],
      modules: [__api__canisterId__js_onRequestGet],
    },
  ]