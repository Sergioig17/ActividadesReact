import './Animal.css';
function Animal({animal,emoji}){    
    return(<>
        <div id="animal">
            <p>{emoji}{animal}</p>
        </div>
    </>)
}

export default Animal;