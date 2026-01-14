import Card from "../../abstractTypes/Card.ts";
import OrderedPile from "../../abstractTypes/OrderedPile.ts"
import MTGCard from "../cards/MTGCard.ts";
import MTGHand from "../hands/MTGHand.ts";
import * as fs from 'fs';
import { fileURLToPath } from 'url';

//Anything you want an MTGDeck to do should be defined here.

export default class MTGDeck extends OrderedPile {


    constructor() {
        super([]);
        let allMTGCards : boolean = this.pileList.every((element) => element instanceof MTGCard);
        if (!allMTGCards) {
            throw new Error("MTGDeck containing cards not of the MTGCard type");
        }
        this.TOP_STACK = this.pileList.length;
    }

    public initialize(filename : string) : void {
        let filePath: string = fileURLToPath(import.meta.url);
        let directory: string = "";
        for(const element of filePath.split("\\")) {
            directory += element + "/"
            if (element === "backend") {
                break;
            }
        }
        directory += "data/" + filename + ".txt";


        if (filename != undefined) {
            let data = fs.readFileSync(directory);
            let fileData: string[] = data.toString().split("\r\n");
            let cards: Card[] = [];
            fileData.forEach(line => {
                let cardData: string[] = line.split("(")[1].replaceAll(")", "").split(" ");
                for (let i=0; i < parseInt(line.split(" ")[0]); i++) {
                    let card = new MTGCard(cardData[0], cardData[1]);
                    this.addCard(card);
                }
            });
        }
        this.shuffle();
    }
}