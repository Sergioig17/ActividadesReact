import { useState } from "react";

function Ejercicio1(){
    const [contador,setContador]=useState(0);

    function click(opcion){
        let cambio=0;
        switch (opcion){
            case 1:
                cambio=1;
            break;
            case 2:
                if(contador>0)
                    cambio=-1;
            break;
            case 3:
                cambio=-contador;
            break;
            case 4:
                cambio=contador;
            break;
        }
        setContador(contador+cambio);
    }

    return(<>
        <h1>El valor actual es: {contador}</h1>
        <button onClick={()=>click(1)}>Agregar</button>
        <button onClick={()=>click(2)}>Restar</button>
        <button onClick={()=>click(3)}>Reiniciar</button>
        <button onClick={()=>click(4)}>Duplicar</button>
    </>)
}

export default Ejercicio1;