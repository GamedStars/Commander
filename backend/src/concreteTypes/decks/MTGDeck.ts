import Card from "../../abstractTypes/Card.ts";
import OrderedPile from "../../abstractTypes/OrderedPile.ts"
import MTGCard from "../cards/MTGCard.ts";
import MTGHand from "../hands/MTGHand.ts";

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

    public draw(hand : MTGHand) : void {
        if (this.TOP_STACK <= 0) {
            throw new Error("Cannot draw with empty deck");
        }
        this.playToUnorderedPile(this.pileList[this.TOP_STACK], hand);
    }

    
    

}