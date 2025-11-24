import Boton from "./Boton.jsx";

function Ejercicio3(){
    let resultado=[];

    for(let i=0;i<3;i++)
      resultado.push(<Boton numero={i}></Boton>)

    return (<>
        {resultado}
    </>);
}

export default Ejercicio3;