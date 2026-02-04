function ItemList({ items }) {
  if (items.length === 0) {
    return <p style={{
      textAlign: "center", padding: "12px",
      border: "1px solid #ddd",
      borderRadius: "8px",
   
        margin: "auto" ,
            width: "70%",
    }}>
      No items found</p>;
  }

  return (
    <ul style={{ listStyle: "none", padding: 0 }}>
      {items.map(item => (
        <li
          key={item.id}
          style={{
            margin: "auto" ,
            width: "70%",
            padding: "10px",
            marginBottom: "15px",
            border: "1px solid black",
            borderRadius: "5px", 
          }}
        >
          <h4 style={{ margin: "0 0 6px 0" }}>{item.name}</h4>

          <p style={{ margin: "4px 0",  }}>
            Category: <strong>{item.category}</strong>
          </p>

          <p style={{ margin: "4px 0" }}>
            Price: ₹{item.price}
          </p>
        </li>
      ))}
    </ul>
  );
}

export default ItemList;
