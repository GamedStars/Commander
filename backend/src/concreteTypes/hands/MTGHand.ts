import Card from "../../abstractTypes/Card.ts";
import UnorderedPile from "../../abstractTypes/UnorderedPile.ts";
import OrderedPile from "../../abstractTypes/UnorderedPile.ts"
import MTGCard from "../cards/MTGCard.ts";

//Anything you want an MTGDeck to do should be defined here.

export default class MTGHand extends UnorderedPile {
        
    constructor() {
        super([]);
    }

}