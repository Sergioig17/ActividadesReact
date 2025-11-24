import Animal from "./animal";

function Ejercicio6(){
    let resultado=[];
    let animales=['dog', 'cat', 'chicken', 'cow', 'sheep', 'horse'];
    let emojis=["🐶","🐱","🐔","🐮","🐑","🐴"];
    animales.forEach((animal,index) => {
        resultado.push(<Animal animal={animal} emoji={emojis[index]} key={index}></Animal>)
    });

    return (
        <section className="Animales">
        {resultado}
        </section>
    );
}


export default Ejercicio6;