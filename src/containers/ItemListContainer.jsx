import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getProductos } from "../data/productos";
import ItemList from "../components/ItemList";

const ItemListContainer = () => {
  const [productos, setProductos] = useState([]);
  const { categoryId } = useParams();

  useEffect(() => {
    getProductos().then((res) => {
      if (categoryId) {
        setProductos(res.filter((prod) => prod.categoria === categoryId));
      } else {
        setProductos(res);
      }
    });
  }, [categoryId]);

  return (
    <div>
      <h2 style={{ padding: "20px" }}>
        {categoryId ? `Categoría: ${categoryId}` : "Catálogo de productos"}
      </h2>
      <ItemList productos={productos} />
    </div>
  );
};

export default ItemListContainer;
