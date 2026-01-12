import { useEffect, useState } from 'react';
import './Card.css'

export default function Card(props) {

    const [cardImg, setCardImg] = useState(null);

    let id = props.id
    let set = props.set
    async function fetchCard(params) {
        const url = "https://api.scryfall.com/cards/" + set + "/" + id;
        const response = await fetch(url);
        const returnedJSON = await response.json();

        const xx = 'http://localhost:4000/api';
        const ss = await fetch(xx, {
            method: "GET",
        });
        
        return(returnedJSON.image_uris.png);
    }

    useEffect(() => {
        let ignore = false;
        setCardImg(null)
        fetchCard().then(data => {
            if (!ignore) {
                setCardImg(data)
            }
        })
        return () =>{
            ignore = true
        }
    }, []);

    return (
        <img className="handCard" src={cardImg} alt="logo" />
    )
}