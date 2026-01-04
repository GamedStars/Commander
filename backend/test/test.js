import MTGCard from "../src/concreteTypes/cards/MTGCard.ts";
import MTGDeck from "../src/concreteTypes/decks/MTGDeck.ts";
import assert from "assert";


describe("Testing the MTGDeck", function () {

    let card1;
    let card2;

    describe("MTGDeck no error test cases", function () {
        before(function () {
            card1 = new MTGCard("ltr", "313");
            card2 = new MTGCard("wot","55");
        });
        it("MTGDeck initialize with empty", function () {
            try {
                let deck = new MTGDeck([]);
            } catch {
                assert.fail("Should not have thrown an error");
            }
        });
        it("MTGDeck initialize with one", function () {
            try {
                let deck = new MTGDeck([card1]);
            } catch {
                assert.fail("Should not have thrown an error");
            }
        });
        it("Adding/Removing a single card", function () {
            try {
                let deck = new MTGDeck([]);
                deck.addCard(card1);
                let result = deck.toJson();
                assert.equal(result.length, 1);
                deck.removeCard(card1);
                result = deck.toJson();
                assert.equal(result.length, 0);
            } catch {
                assert.fail("Should not have thrown an error");
            }
        });
        it("Removing a non-existent card does nothing", function () {
            try {

                let deck = new MTGDeck([]);
                deck.removeCard(card1);
                let result = deck.toJson();
                assert.equal(result.length, 0);
                deck.addCard(card1);
                result = deck.toJson();
                assert.equal(result.length, 1);
                deck.removeCard(card2);
                result = deck.toJson();
                assert.equal(result.length, 1);
            } catch {
                assert.fail("Should not have thrown an error");
            }
        });
    });
    describe("MTGDeck error test cases", function () {
        
    });
});