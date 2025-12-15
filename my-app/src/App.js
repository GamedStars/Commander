import './App.css';
import { useState } from 'react';

function App() {

    const [card, setCard] = useState(null);

    Card("wot",55, setCard);

    return (
        <img src={card} className="App-logo" alt="logo" />
    );
}


async function Card(set, id, setter) {

    console.log(set, id);
    const url = "https://api.scryfall.com/cards/" + set + "/" + id;

    const response = await fetch(url);
    const returnedJSON = await response.json();

    console.log(returnedJSON.image_uris.png);

    setter(returnedJSON.image_uris.png);
}



export default App;
