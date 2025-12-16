import express from "express";
import cors from "cors";

const API_VERSION = "1";
const STATUS_CREATED = 201;
const STATUS_OK = 200;
const STATUS_BAD = 400;
const STATUS_ERR = 500;
const NUM_RESULT_ROWS = 1000;


export default class Server {

    constructor(port) {
        this.express = express();
        this.port = port;
        this.express.use(express.json())
        this.express.use(express.raw({ type: "application/*", limit: "10mb" }));
        this.express.use(cors());
        console.log("hi");
    }

    createEndpoints() {
        this.anEndpoint();
    }

    anEndpoint() {
        this.express.get('/api', (req, res) => {
            const data = {
                message: "Hello from the API",
                status: "success",
            };
            res.json(data);
        });
    }

    start() {
        this.createEndpoints();
        this.express.listen(this.port, () => {
            console.log("Server is running!");
        });
    }
}