import Card from "./Card.ts"
import Pile from "./Pile.ts"
import UnorderedPile from "./UnorderedPile.ts"


//This interface/abstract should be used for displaying a deck for main menu purposes, 
// using the deck for in game purposes,
// this same abstract/interface should also be used for implementing a hand?, discard. 

//CONCERN: if we use this to implement hands or stuff like that then we break a programming principle
// which is the Interface-segregration principle. Our Hand class would depend on Deck but the Hand class
// does not need the shuffle/getAlphabetical order functions.

export default abstract class OrderedPile extends Pile {

    protected TOP_STACK : number = 0;
    protected BOTTOM_STACK : number = 0;

    //EFFECTS: Shuffles the deck using Fisher-Yates algorithm.
    //MODIFIES: this.deckList
    public shuffle() : Card[] {
        for (let i = this.pileList.length - 1; i >= 1; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [this.pileList[i], this.pileList[j]] = [this.pileList[j], this.pileList[i]];
        }
        return this.pileList;
    };

    public addCard(card : Card) : Card[] {
        super.addCard(card);
        this.TOP_STACK += 1;
        return this.pileList;
    }

    protected removeCard(card: Card): Card[] {
        if (super.removeCard(card).length === 0) {
            return [];
        }
        this.TOP_STACK -=1;
        return this.pileList;
    }

    protected insertCard(card : Card, position : number) : Card[] {
        if (!(0 <= position && position <= this.TOP_STACK)) {
            throw new Error("Position given is not between 0 and TOP of STACK");
        }
        this.pileList.splice(position,0,card);
        this.TOP_STACK += 1;
        return this.pileList;
    }

    //EFFECTS: Returns an ordered list of this.decklist with the card names.
    //PS; this should be used when displaying a decklist
    public getAlphabeticalOrder(): string[] {
        return [];
    };

    //EFFECTS: removes mentioned card 
    protected insertFoundCardTo(card : Card, pile : OrderedPile, position : number) {
        if (this.TOP_STACK === 0) {
            return;
        }
        this.removeCard(card);
        pile.insertCard(card, position);
    }

    //EFFECTS: Removes named card and then 
    protected playFoundCardTo(card : Card, pile : Pile) {
        if (this.TOP_STACK === 0) {
            return;
        }
        this.removeCard(card);
        pile.addCard(card);
    }

    public drawTo(pile : Pile) {
        if (this.TOP_STACK === 0) {
            return;
        }
        const card : Card = this.pileList[this.TOP_STACK - 1];
        this.playFoundCardTo(card, pile);

    }
}