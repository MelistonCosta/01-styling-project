import { useState } from "react";
import "./Exercise1.css"
export default function Exercise1 () {
    const [color, setColor] = useState('white');
    
    function handleYesClick() {
        setColor('green');
    }
    
    function handleNoClick() {
        setColor('red');
    }
    return (
        <div className="exercise1">
            <h1 className="center" style={{ color: color }}>CSS is great!</h1>
            <menu>
                <li>
                    <button onClick={handleYesClick}>Yes</button>
                </li>
                <li>
                    <button onClick={handleNoClick}>No</button>
                </li>
            </menu>
        </div>
    )
}