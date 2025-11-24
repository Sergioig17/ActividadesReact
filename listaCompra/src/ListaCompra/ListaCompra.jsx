import { useState } from "react";
import Items from "./Items/Items";
import './ListaCompra.css';
function ListaCompra(){
    const [items,setItems]=useState([]);
    const [cantidades,setCantidades]=useState([]);
    const [nombre,setNombre]=useState("");
    const [nombreed,setNombreed]=useState("");
    const [newNombre,setNewnombre]=useState("");
    const [editando,setEditando]=useState(false);
    
    let mostrarItems=items.map((item,index)=>{
        let resultado;
        if(!editando)
            resultado= (<Items key={index} nombre={item} onBorrado={onBorrado} editar={Empezaraeditar} cantidad={cantidades[index]}></Items>)
        else{
            if(item==nombreed){
                resultado= (<div id="edit">                  
                    <input value={newNombre} onChange={(e)=>setNewnombre(e.target.value)}></input>
                    <button onClick={()=>editar(newNombre)}>Editar</button>
                    <button onClick={()=>setEditando(false)}>Cancelar</button>
                    </div>)
             }
             else
                resultado=(<><Items key={index} nombre={item} onBorrado={onBorrado} editar={Empezaraeditar} cantidad={cantidades[index]}></Items></>)
        }
        return resultado;
        
    })

    function onBorrado(nombre){
        setCantidades(cantidades.filter((cantidad,index)=>index!==items.indexOf(nombre)));
       setItems(items.filter(item=>item!==nombre));
    }
    
    function anadir(nombrea){
        let index=items.indexOf(nombrea);
        let cantidad=index==-1?0:cantidades[index]+1;

        if(index==-1){
            setItems([...items,nombrea]);
            setCantidades([...cantidades,cantidad]);
        }else{
            setCantidades(cantidades.map((parametro,id)=>{
                return id==index?cantidad:parametro; 
            }));
        }
        setNombre("");
    }

    function editar(nuevonom){
        if(items.indexOf(nuevonom)==-1)
            setItems(items.map((item)=>{
            return item==nombreed?nuevonom:item;
        }))
        else{
            onBorrado(nombreed);
            setNombreed("");
            
            setCantidades(cantidades.map((parametro,id)=>{
                return id==items.indexOf(nuevonom)?(parametro+1):parametro; 
            }));
        }
        setEditando(false);
    }
    function Empezaraeditar(nombreaedit){
        setNewnombre("")
        setNombreed(nombreaedit);
        setEditando(true);
    }


    return (<div id="gro">
            <h1>Lista de la compra</h1>
            <input key="anadiendo" value={nombre} onChange={(e)=>setNombre(e.target.value)}></input>
            <button id="anadir" onClick={()=>anadir(nombre)}>Añadir</button><br/>
            {mostrarItems}
        </div>)
    

}
export default ListaCompra;