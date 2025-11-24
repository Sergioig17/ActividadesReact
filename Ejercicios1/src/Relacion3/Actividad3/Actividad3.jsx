import Producto from "./Productos";
function Actividad3(){
    let productos=[["Platanos",2.3],["Manzanas",3.1],["Cerezas",5.1]]

    return productos.map((producto,index)=><Producto nombre={producto[0]}id={index} precio={producto[1]}></Producto>)
}

export default Actividad3;