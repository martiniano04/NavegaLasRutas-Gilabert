import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getProductoPorId } from "../data/productos";
import ItemDetail from "../components/ItemDetail";

const ItemDetailContainer = () => {
  const [producto, setProducto] = useState(null);
  const { itemId } = useParams();

  useEffect(() => {
    getProductoPorId(itemId).then((res) => setProducto(res));
  }, [itemId]);

  if (!producto) {
    return <h2 style={{ padding: "20px" }}>Cargando producto...</h2>;
  }

  return <ItemDetail producto={producto} />;
};

export default ItemDetailContainer;
