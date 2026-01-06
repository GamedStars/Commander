import Card from "../../abstractTypes/Card.ts";
import OrderedPile from "../../abstractTypes/OrderedPile.ts"
import MTGCard from "../cards/MTGCard.ts";
import MTGHand from "../hands/MTGHand.ts";
import * as fs from 'fs';

//Anything you want an MTGDeck to do should be defined here.

export default class MTGDeck extends OrderedPile {

    

    constructor(filename : string) {

        if (filename != undefined) {
            let data = fs.readFileSync("data/" + filename + ".txt")
            let fileData : string[] = data.toString().split("\r\n");
            let cards : Card[] = [];
            fileData.forEach(line => {
                let cardData : string[] = line.split("(")[1].replaceAll(")","").split(" ");
                console.log(cardData);
                let card = new MTGCard(cardData[0], cardData[1]);
                cards.push(card);
            });
            console.log(cards);
            super(cards);
        } else {
            super([]);
            let allMTGCards : boolean = this.pileList.every((element) => element instanceof MTGCard);
            if (!allMTGCards) {
                throw new Error("MTGDeck containing cards not of the MTGCard type");
            }
            this.TOP_STACK = this.pileList.length;
        }
    }

    public draw(hand : MTGHand) : void {
        if (this.TOP_STACK <= 0) {
            throw new Error("Cannot draw with empty deck");
        }
        this.playToUnorderedPile(this.pileList[this.TOP_STACK], hand);
    }

    

    
    

}