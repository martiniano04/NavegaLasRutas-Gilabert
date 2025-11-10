import ItemCount from "./ItemCount";

const ItemDetail = ({ producto }) => {
  return (
    <div style={{ padding: "20px" }}>
      <h2>{producto.nombre}</h2>
      <img src={producto.img} alt={producto.nombre} style={{ width: "250px" }} />
      <p>Categoría: {producto.categoria}</p>
      <p>Precio: ${producto.precio}</p>

      {/* Componente contador */}
      <ItemCount stock={10} inicial={1} onAdd={(cantidad) => console.log(`Agregaste ${cantidad}`)} />
    </div>
  );
};

export default ItemDetail;
