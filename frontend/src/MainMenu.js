import './MainMenu.css';
import Card from './Components/Card';

function MainMenu() {
    
    let numrows = 30;
    const rows = Array(numrows);
    rows.fill(0)

    return (
        <div className="mainScreen">
            <div className="rightPane"></div>
            <div className="middlePane">
                <div className="battlefieldContainer">
                </div>
                <div className="handContainer">
                        {rows.map((element,index)=>{
                            return <Card key={index} set={"wot"} id={"55"}></Card> 
                        })}
                </div>
            </div>
            <div className="leftPane"></div>

        </div>
    );
}


export default MainMenu;
