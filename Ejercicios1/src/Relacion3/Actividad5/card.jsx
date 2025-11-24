
function Card({title,children}){
    return<div id={title}>
        <h2>{title}</h2>
        {children}
    </div>
}

export default Card;