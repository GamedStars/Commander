import express from "express";
import cors from "cors";
import MTGDeck from "../backend/src/concreteTypes/decks/MTGDeck.ts";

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
        this.getDeckEndpoint();
    }

    getDeckEndpoint() {
        this.express.get('/api/deck/:name', (req, res) => {
            const name = req.params.name;
            let status, result;

            try {
                const deck = new MTGDeck();
                deck.initialize(name);
                result = deck.toJson();
                status = STATUS_OK;

            } catch (err) {
                result = {error: err.message}
                status = STATUS_ERR;
            }

            res.json(result);
            res.status(status);
            res.set("APIVersion",API_VERSION);
        });
    }

    start() {
        this.createEndpoints();
        this.express.listen(this.port, () => {
            console.log("Server is running!");
        });
    }
}