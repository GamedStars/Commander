import Server from "./server.js";

(async () => {
    const port = 4000;
    const server = new Server(port);
    await server.start();
})();