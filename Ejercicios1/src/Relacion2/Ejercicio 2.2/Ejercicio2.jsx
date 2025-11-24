import { useState } from "react"

function Ejercicio2(){
    const [mostrar,setMostrar]=useState(true);

    function clickado(){
        setMostrar(mostrar=>!mostrar);
    }
    return(<>
        <button onClick={clickado}>{mostrar?"Ocultar":"Mostrar"}</button>
        {mostrar?
        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. 
            Impedit praesentium dolor porro excepturi nihil fuga blanditiis odit, autem id, sit quos perspiciatis. Magnam harum voluptates iusto repellat sequi tenetur asperiores.
        </p>
        :null}
    </>)
}



export default Ejercicio2;