import MTGCard from "../src/concreteTypes/cards/MTGCard.ts";
import MTGDeck from "../src/concreteTypes/decks/MTGDeck.ts";
import assert from "assert";
import MTGPlayer from "../src/concreteTypes/players/MTGPlayer.ts";
import MTGGame from "../src/concreteTypes/game/MTGGame.ts";


describe("Testing the MTGDeck", function () {

    let card1;
    let card2;

    describe("MTGDeck no error test cases", function () {
        before(function () {
            card1 = new MTGCard("ltr", "313");
            card2 = new MTGCard("wot","55");
        });
        it("Initializing using a decklist", function () {
            try {
                let deck = new MTGDeck();
                deck.initialize("legolas1");
            } catch (error) {
                console.log(error);
                assert.fail("Should not have thrown as error");
            }
        });
        it("Adding/Removing a single card", function () {
            try {
                let deck = new MTGDeck();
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

                let deck = new MTGDeck();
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

describe("Testing the MTGPlayer", function () {

    let player1;
    let player2;

    before(function () {
        player1 = new MTGPlayer("legolas1");
    });
    it("Testing one draw", function () {
        try {
            player1.draw();
            assert.equal(player1.hand.toJson().length, 1);
        } catch (error) {
            console.log(error);
            assert.fail("Should not have thrown an error");
        }
    });
    it("Testing five more draws", function () {
        try {
            player1.draw(6);
            assert.equal(player1.hand.toJson().length, 7);
        } catch (error) {
            console.log(error);
            assert.fail("Should not have thrown an error");
        }
    });
});

describe("Testing the MTGGame", function () {

    let game;
    before(function () {
        const playerDeck = new Map();
        playerDeck.set("GamedStars", "legolas1");
        game = new MTGGame(playerDeck);

    });
    it("Testing initialize", function () {
    });
});