const Product =({id, name, price, children})=>{
    const divStyle = {
        border: "1px solid black",
        padding: "10px",
        margin: "10px"
    }
    return <div style={divStyle}>
        <h4>{name}</h4>
        Price: {price}<br/>
        {children}
    </div>
}

export default Product