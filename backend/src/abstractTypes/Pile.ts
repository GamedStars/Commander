import Card from "./Card.ts"

export default abstract class Pile {

    protected pileList : Card[];
    

    constructor(pileList : Card[]) {
        this.pileList = pileList;
    }
    
    //MODIFIES: this
    //EFFECTS: Adds a card to the pileList. Then returns the pileList
    public addCard(card : Card) : Card[] {
        this.pileList.push(card);
        return this.pileList;
    }

    //MODIFIES: this
    //EFFECTS: Removes a named card to the pileList. Then returns the pileList
    protected removeCard(card : Card) : Card[] {
        const index = this.pileList.indexOf(card);
        if (index > -1) { 
            this.pileList.splice(index, 1); 
        } else {
            return [];
        }
        return this.pileList;
    }

    //EFFECTS: returns a json of the pile list.
    public getPileList() : Card[] {
        return this.pileList;
    }

    //EFFECTS: Returns an JSONified version of the deck
    public toJson() : object {
        const JSONString : string = JSON.stringify(this.pileList);
        return JSON.parse(JSONString); 
    };

    //EFFECTS: Finds all the cards that match the search query.
    protected search(query : string) : Card[] {
        return [];
    }

}