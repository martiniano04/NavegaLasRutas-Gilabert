import { useState } from "react";

const ItemCount = ({ stock, inicial, onAdd }) => {
  const [cantidad, setCantidad] = useState(inicial);

  const incrementar = () => {
    if (cantidad < stock) setCantidad(cantidad + 1);
  };

  const decrementar = () => {
    if (cantidad > 1) setCantidad(cantidad - 1);
  };

  return (
    <div style={{ marginTop: "20px" }}>
      <button onClick={decrementar}>-</button>
      <span style={{ margin: "0 10px" }}>{cantidad}</span>
      <button onClick={incrementar}>+</button>
      <div>
        <button onClick={() => onAdd(cantidad)}>Agregar al carrito</button>
      </div>
    </div>
  );
};

export default ItemCount;
