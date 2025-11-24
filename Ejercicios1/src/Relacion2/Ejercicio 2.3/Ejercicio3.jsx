import { useState } from "react"

function Ejercicio3(){
    const [contenido,setContenido]=useState("");

    return(<>
        <h1>Cantidad de letras escritas:{contenido.length}</h1>
        <input type="text" value={contenido} onChange={(e)=>setContenido(e.target.value)}></input>
        <p>{contenido}</p>
        <button onClick={()=>setContenido("")}>Limpiar texto</button>
    </>
    )
}

export default Ejercicio3;