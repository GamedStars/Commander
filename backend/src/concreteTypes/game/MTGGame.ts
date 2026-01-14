import MTGPlayer from "../players/MTGPlayer.ts";



export default class MTGGame {

    //In a game we have players
    private players: Map<string, MTGPlayer> = new Map<string, MTGPlayer>();

    constructor(namesOfPlayers : Map<string, string>) {
        for (const [player, deckName] of namesOfPlayers) {
            this.players.set(player, new MTGPlayer(deckName, player));
        }
    }

    public draw(player : string, times : number = 1) : object {
        const playerToDraw: MTGPlayer | undefined = this.players.get(player);
        if (playerToDraw === undefined) {
            throw new Error("no player found to draw");
        } else {
            playerToDraw.draw(times);
            return playerToDraw.getHand();
        }
    }

}