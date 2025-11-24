import { useState } from "react"

function Boton({numero}){
    
    function clicko(){
        alert("Pulsastes el boton" +numero);
    }

    return (<button onClick={clicko}>Boton {numero}</button>)
}


export default Boton;