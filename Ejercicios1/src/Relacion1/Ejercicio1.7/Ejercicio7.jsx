import { useState } from "react";

function Ejercicio7(){

    const [nombre,setNombre]=useState("");
    const [apellidos,setApellido]=useState("");

    function botonclick(){
        alert("Hello "+nombre+" "+apellidos);
    }


    return <>
        <h1>Formulario nombre</h1>
        <input value={nombre} onChange={e=>(setNombre(e.target.value))}></input>
        <input value={apellidos} onChange={e=>(setApellido(e.target.value))}></input>
        <button onClick={botonclick}>GREET ME</button>;
    </>;
}


export default Ejercicio7