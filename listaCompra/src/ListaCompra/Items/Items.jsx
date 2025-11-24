import './Items.css'

function Items({ nombre, onBorrado, editar, cantidad }) {
    return (
        <div id="item">
            <li>
                <span id="nombre">{nombre}</span>
                <span id="cantidad">Cantidad: {cantidad}</span>
                <div id="acciones">
                    <button id="editar" onClick={() => editar(nombre)}>Editar</button>
                    <button id="borrar" onClick={() => onBorrado(nombre)}>Borrar</button>
                </div>
            </li>
        </div>
    );
}

export default Items;
