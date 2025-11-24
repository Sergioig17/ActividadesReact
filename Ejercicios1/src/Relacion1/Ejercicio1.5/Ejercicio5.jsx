function Ejercicio5(){
    let miArray=['dog', 'cat', 'chicken', 'cow', 'sheep', 'horse'];

    let resultado=<ul>{miArray.map((animal=><li>{animal}</li>),1)}</ul>
    
    return resultado;
}



export default Ejercicio5;