import { useState } from "react";
import "./Exercise2.css"

export default function Exercise2() {
    const [color, setColor] = useState('');
    
    function handleYesClick() {
        setColor('highlight-green');
    }
    
    function handleNoClick() {
        setColor('highlight-red');
    }
    return (
        <div id="app2">
          <h1 className={color}>CSS is great!</h1>
          <menu>
            <li>
              <button onClick={handleYesClick}>Yes</button>
            </li>
            <li>
              <button onClick={handleNoClick}>No</button>
            </li>
          </menu>
        </div>
    );
}