const productos = [
  {
    id: 1,
    nombre: "Remera Nike",
    categoria: "remeras",
    precio: 20000,
    img: "https://via.placeholder.com/200x200?text=Remera+Nike"
  },
  {
    id: 2,
    nombre: "Zapatillas Adidas",
    categoria: "zapatillas",
    precio: 40000,
    img: "https://via.placeholder.com/200x200?text=Zapatillas+Adidas"
  },
  {
    id: 3,
    nombre: "Pantalón Puma",
    categoria: "pantalones",
    precio: 30000,
    img: "https://via.placeholder.com/200x200?text=Pantalon+Puma"
  },
  {
    id: 4,
    nombre: "Remera Adidas",
    categoria: "remeras",
    precio: 18000,
    img: "https://via.placeholder.com/200x200?text=Remera+Adidas"
  }
];

// 🔹 Simula obtener todos los productos
export const getProductos = () => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(productos);
    }, 1000); // simula 1 segundo de demora
  });
};

// 🔹 Simula obtener un producto por ID
export const getProductoPorId = (id) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(productos.find((p) => p.id === parseInt(id)));
    }, 1000);
  });
};
