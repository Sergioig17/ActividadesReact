import './Perfil.css'

function Perfil({nombre,edad,isOnline,imagenurl}){
    let borde="red";
    let gris="100%";
    if(isOnline){
        borde="green";
        gris="0%";
    }
    return(<>
        <div id="marco" style={{borderColor:borde}}>
            <img src={imagenurl} alt="imagenperfil" title="imagen-Perfil" style={{filter:"grayscale("+gris+")"}}></img>
        </div>
        <p><strong>Nombre:</strong>{nombre}</p>
        <p><strong>Edad:</strong>{edad}</p>
    </>)   

}

export default Perfil;