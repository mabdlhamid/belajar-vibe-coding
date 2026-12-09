import { Elysia } from "elysia";
import { healthRoutes } from "./routes/health";

const port = Number(process.env.PORT ?? 3000);

export const app = new Elysia()
  .onError(({ code, error, set }) => {
    if (code === "NOT_FOUND") {
      set.status = 404;
    } else if (code === "VALIDATION") {
      set.status = 400;
    } else if (!set.status || set.status === 200) {
      set.status = 500;
    }

    return {
      status: "error",
      code,
      message: error instanceof Error ? error.message : "Internal server error",
    };
  })
  .get("/", () => ({
    name: "belajar-vibecoding",
    status: "running",
  }))
  .use(healthRoutes)
  .listen(port);

console.log(
  `Elysia server is running at http://${app.server?.hostname}:${app.server?.port}`,
);
