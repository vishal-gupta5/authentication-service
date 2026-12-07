import { createServer } from "node:http";
import { createServerApplication } from "./app/index.js";

async function main() {
  try {
    const app = createServerApplication();
    const server = createServer(app);
    const PORT: number = 8080;

    server.listen(PORT, () => {
      console.log(`http Server is running on POST ${PORT}`);
    });
  } catch (error) {
    console.log(`Error staring http server`);
    throw error;
  }
}

main();
