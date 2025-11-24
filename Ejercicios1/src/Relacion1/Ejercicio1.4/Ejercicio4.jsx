import { useState } from "react";

function Ejercicio4(){
    const [contador,setContador]=useState(1);

    function aumento(){
        setContador(contador+1);
    }

    return (<>
        <h2>Llevas {contador} clicks</h2>
        <button onClick={aumento}>¡Clickame!</button>
    </>)

}

export default Ejercicio4;