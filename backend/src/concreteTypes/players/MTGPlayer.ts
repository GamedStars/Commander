import MTGDeck from "../decks/MTGDeck.ts"
import MTGHand from "../hands/MTGHand.ts";

export default class MTGPlayer {

    //Each player has a life, deck, hand, graveyard, exile, (counter counters)
    public userName : string;
    private deck : MTGDeck = new MTGDeck();
    private hand : MTGHand = new MTGHand();


    constructor(deck : string, userName : string = "Anon") {
        this.userName = userName;
        this.deck.initialize(deck);
    }

    public draw(iterations : number = 1) {
        for (let _ = 0; _ < iterations; _++) {
            this.deck.drawTo(this.hand);
        }
    }

    public getHand() : object {
        return this.hand.toJson();
    }

    public getDeck() : object {
        return this.deck.toJson();
    }


}