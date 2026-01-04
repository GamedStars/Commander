import './MainMenu.css';
import { useState } from 'react';

function MainMenu() {

    const [card, setCard] = useState(null);

    Card("wot",55, setCard);

    return (
        <div className="mainScreen">
            <div className="rightPane"></div>
            <div className="middlePane">
                <div className="battlefieldContainer">
                </div>
                <div className="handContainer">
                    <img className="handCard" src={card} alt="logo" />
                    {/* <img className="handCard" src={card} alt="logo" /> */}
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
