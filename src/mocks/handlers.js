import { http, HttpResponse, delay } from "msw";
import { products } from "./products";

export const handlers = [
  http.get("/api/products", async () => {
    // Simula latencia real (red)
    await delay(300);

    return HttpResponse.json(products, {
      status: 200,
      headers: {
        "Cache-Control": "no-store",
      },
    });
  }),
];
