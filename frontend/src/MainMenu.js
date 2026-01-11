import './MainMenu.css';
import { useState, useEffect } from 'react';


const SCROLL_SPEED = 2.5;

function MainMenu() {

    const [rows, setRows] = useState(null);
    useEffect(() => {
        deck();
        const scrollContainer = document.getElementById("myHand");

        scrollContainer.addEventListener("wheel", (evt) => {
            evt.preventDefault();
            scrollContainer.scrollLeft += evt.deltaY * SCROLL_SPEED;
        });
    }, [])

    
    
    const deck = async () => {
        let deckName = "bumbleflower1";
        const url = 'http://localhost:4000/api/deck/' + deckName;
        const response = await fetch(url, {
            method: "GET",
        });
        let result = await response.json();
        populateDeck(result).then( (cards) => {
            console.log("HEREOIRHEOIRHIO", cards);
            setRows(cards);
        });
    }
    
    return (
        <div className="mainScreen">
            <div className="rightPane"></div>
            <div className="middlePane">
                <div className="battlefieldContainer">
                </div>
                <div className="handContainer" id="myHand">
                    {rows}
                </div>
            </div>
            <div className="leftPane">

            </div>

        </div>
    );
}

async function populateDeck(result) {
    let tempRows = [];
    for (const card of result) {
        getCardImage(card).then( (response) => {
            tempRows.push(response);
            console.log(response);
        })
    }
    return tempRows;
}

async function getCardImage(card) {

    const url = "https://api.scryfall.com/cards/" + card.set + "/" + card.id;

    try {
        const response = await fetch(url);
        const returnedJSON = await response.json();
        console.log(returnedJSON.image_uris);
        return <img className="handCard" src={returnedJSON.image_uris.png} alt="logo" />;
    } catch (error) {
        console.log(error);
    }
    
}

export default MainMenu;
