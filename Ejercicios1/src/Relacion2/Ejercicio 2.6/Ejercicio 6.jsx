import { useState } from "react";

function Ejercicio6(){
    const [nombre,setNombre]=useState("");
    const [email,setEmail]=useState("");
    const [enviado,setEnviado]=useState(false);

    function enviar(e){
        e.preventDefault();
        setEnviado(enviado=>!enviado);
    }

return (<>
    {enviado?(<><h2>Los datos del formulario son:</h2><p><strong>Nombre:</strong>{nombre}</p>
    <p><strong>Email:</strong>{email}</p></>)
    :(<>
    <form onSubmit={(e)=>enviar(e)}>
        <label htmlFor="nombre">Nombre</label>
        <input type="text" name="nombre" id="nombre" value={nombre} onChange={(e)=>setNombre(e.target.value)}></input>
        <label htmlFor="email">Email</label>
        <input type="text" name="email" id="email" value={email} onChange={(e)=>setEmail(e.target.value)}></input>
        <input type="submit" value={"Enviar"}></input>

    </form>
    </>)}
</>)
}

export default Ejercicio6;