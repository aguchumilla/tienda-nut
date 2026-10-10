import Item from "./Item";

function ItemList({productos}) {
    return (
        <div className="item-list" style={{display:'flex', flexWrap:'wrap', gap:'16px', justifyContent:'center'}}>
            {productos.map((prod) => (
                <Item key={prod.id} producto={prod}/>    
            ))}
        </div>
    )
}

export default ItemList;