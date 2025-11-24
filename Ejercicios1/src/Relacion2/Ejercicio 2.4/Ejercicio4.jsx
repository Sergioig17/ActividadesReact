import { useState } from "react";

function Ejercicio4(){
    const [color,setColor]=useState("grey")
    return (<>
        <div style={{width:"200px", height:"200px",backgroundColor:color}}></div>
        <label>Introduce un color</label>
        <input value={color} onChange={(e)=>(setColor(e.target.value))}></input>
        <br/>
        <button onClick={()=>setColor("Red")}>Rojo</button>
        <button onClick={()=>setColor("Blue")}>Azul</button>
        <button onClick={()=>setColor("Green")}>Verde</button>
    </>)

}
export default Ejercicio4;