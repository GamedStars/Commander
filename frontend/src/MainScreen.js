import './MainScreen.css';
import Card from './Components/Card';
import { useState, useEffect } from 'react';


const SCROLL_SPEED = 2.5;

function MainScreen() {

    const [rows, setRows] = useState([]);
    const [drawAmount, setDrawAmount] = useState(1);
    useEffect(() => {
        createGame();

        const scrollContainer = document.getElementById("myHand");

        scrollContainer.addEventListener("wheel", (evt) => {
            evt.preventDefault();
            scrollContainer.scrollLeft += evt.deltaY * SCROLL_SPEED;
        });

        const image = document.getElementById('myDeck');
        const contextMenu = document.getElementById('deckMenu');

        image.addEventListener('contextmenu', function (e) {
            e.preventDefault();

            console.log(contextMenu);
            contextMenu.style.display = 'block';
            contextMenu.style.left = `${e.pageX}px`;
            contextMenu.style.top = `${e.pageY}px`;
        });

        document.addEventListener('click', function (e) {
            if (!contextMenu.contains(e.target) && e.target.id !== 'myImage') {
                contextMenu.style.display = 'none';
            }
        });

    }, [])

    const createGame = async () => {
        const url1 = 'http://localhost:4000/api/newgame';
        const response2 = await fetch(url1, {
            method: "PUT",
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ "GamedStars": "legolas1" }),
        });
        console.log("passed");
    }
    const draw = async () => {
        const url = `http://localhost:4000/api/GamedStars/draw/${drawAmount}`
        const response = await fetch(url, {
            method: "GET",
        });
        let result = await response.json();
        console.log(result);
        setRows(result);
        setDrawAmount(1);
    }
    
    return (
        <div className="mainScreen">
            <div className="leftPane">
            </div>
            <div className="middlePane">
                <div className="battlefieldContainer">
                </div>
                <div className="handContainer" id="myHand">
                    {rows.map((element, index) => {
                        return <Card key={index} set={element.set} id={element.id}></Card>
                    })}
                </div>
            </div>
            <div className="rightPane">
                <div className="deckContainer">
                    <div className="deckMenu" id="deckMenu">
                        <ul>
                            <li>
                                <div className='test1'>
                                    <button onClick={()=>setDrawAmount(drawAmount + 1)}>+</button>
                                    <button onClick={draw}>Draw {drawAmount}</button>
                                    <button onClick={() => setDrawAmount(Math.max(1, drawAmount - 1))}>-</button>
                                </div>
                            </li>
                            <li><div className='test2'><button>hi</button></div></li>
                            <li><div className='test3'><button>hi</button></div></li>
                        </ul>
                    </div>
                    <img src="images/cardBack.png" id="myDeck"/>
                </div>
            </div>

        </div>
    );
}

// async function populateDeck(result) {
//     let tempRows = [];
//     for (const card of result) {
//         getCardImage(card).then( (response) => {
//             tempRows.push(response);
//             console.log(response);
//         })
//     }
//     return tempRows;
// }

export default MainScreen;
