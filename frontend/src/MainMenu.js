import './MainMenu.css';
import { useState } from 'react';

function MainMenu() {

    const [card, setCard] = useState(null);

    Card("wot",55, setCard);

    const rows = [];
    let numrows = 30;
    for (let i = 0; i < numrows; i++) {
        rows.push(<img className="handCard" src={card} alt="logo" />);
    }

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


async function Card(set, id, setter) {

    console.log(set, id);
    const url = "https://api.scryfall.com/cards/" + set + "/" + id;

    const response = await fetch(url);
    const returnedJSON = await response.json();

    console.log(returnedJSON.image_uris.png);

    setter(returnedJSON.image_uris.png);

    const xx = 'http://localhost:4000/api';
    const ss = await fetch(xx, {
        method: "GET",
    });
    console.log(await ss.json());
}



export default MainMenu;
