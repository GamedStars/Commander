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
        return this.pileList;
    };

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

    //EFFECTS: removes the card from the 
    protected playToOrderedPile(card : Card, pile : OrderedPile, position : number) {
        this.removeCard(card);
        pile.insertCard(card, position);
        this.TOP_STACK -= 1;
    }

    protected playToUnorderedPile(card : Card, pile : UnorderedPile) {
        this.removeCard(card);
        pile.addCard(card);
        this.TOP_STACK -= 1;
    }
}