import './MainMenu.css';
import { useState } from 'react';

function MainMenu() {

    const [deck, setDeck] = useState(null);

    Deck("legolas1", setDeck);

    const rows = [];
    let numrows = 30;
    deck.getPileList().forEach(card => {
        rows.push(getCardImage());
    });
    return (
        <div className="mainScreen">
            <div className="rightPane"></div>
            <div className="middlePane">
                <div className="battlefieldContainer">
                </div>
                <div className="handContainer">
                        {rows}
                </div>
            </div>
            <div className="leftPane"></div>

        </div>
    );
}

async function getCardImage(card) {
    const url = "https://api.scryfall.com/cards/" + card.getSet() + "/" + card.getID();

    const response = await fetch(url);
    const returnedJSON = await response.json();

    console.log(returnedJSON.image_uris.png);

    return <img className="handCard" src={returnedJSON.image_uris.png} alt="logo" />;
}


async function Deck(deckName, setter) {

    const xx = 'http://localhost:4000/api';
    const ss = await fetch(xx, {
        method: "GET",
    });
    console.log(await ss.json());
}



export default MainMenu;
