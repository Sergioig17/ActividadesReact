import { useState } from "react";
import Contadorhijo from "./contadorhijo";
import BotonReset from "./BotonReset";

function Actividad4(){
    const [contador,setContador]=useState(0);

    function incremento(){
        setContador(contador+1);
    }
    function resetear(){
        setContador(0);
    }
    return(<>
        <h1>Contador: {contador}</h1>
        <Contadorhijo onCLick={incremento}></Contadorhijo>
        <BotonReset onClick={resetear}></BotonReset>
    </>)
}


export default Actividad4;