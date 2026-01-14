import express from "express";
import cors from "cors";
import MTGDeck from "../backend/src/concreteTypes/decks/MTGDeck.ts";
import MTGGame from "../backend/src/concreteTypes/game/MTGGame.ts";

const API_VERSION = "1";
const STATUS_CREATED = 201;
const STATUS_OK = 200;
const STATUS_BAD = 400;
const STATUS_ERR = 500;
const NUM_RESULT_ROWS = 1000;
let runningGames = null;
//TODO: Change into map, with unique game codes and then use those to find games to do things.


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
        this.createGameEndpoint();
        this.drawEndpoint();
    }

    createGameEndpoint() {
        this.express.put("/api/newgame", (req, res) => {
            const content = req.body;
            let result, status;
            try {
                let map = new Map(Object.entries(content));
                runningGames = new MTGGame(map);
                status = STATUS_OK;
            } catch (err) {
                console.log("ERROR", err);
                result = {error : err.message}
                status = STATUS_ERR;
            }
            res.status(status);
            res.set("APIVersion", API_VERSION);
        })
    }

    drawEndpoint() {
        this.express.get("/api/:name/draw/:times", (req, res) => {
            const name = req.params.name;
            const times = req.params.times;
            let result, status;

            try {
                console.log(name, times, "-----------------------------------------");
                result = runningGames.draw(name, times);
                console.log(result);
                status = STATUS_OK;
            } catch (err) {
                console.log("ERROR", err);
                result = { error: err.message }
                status = STATUS_ERR;
            }

            res.json(result);
            res.status(status);
            res.set("APIVersion", API_VERSION);
        })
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