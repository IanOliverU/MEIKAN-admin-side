import { createServer } from "node:http";
import next from "next";

const hostname = "127.0.0.1";
const port = Number(process.argv[2] ?? process.env.PORT ?? 3000);
const app = next({ dev: true, hostname, port });
const handle = app.getRequestHandler();

await app.prepare();

createServer((request, response) => {
  handle(request, response);
}).listen(port, hostname, () => {
  console.log(`MEIKAN admin dev server ready at http://${hostname}:${port}`);
});
