import { Link } from "react-router";
import { Table } from "react-bootstrap";
import ItemProducto from "./products/ItemProducto";
import { useEffect, useState } from "react";
import { borrarProductoAPI, listaProductos } from "../../helpers/queries";


const Administrador = () => {
const [products,setProducts] = useState([])

useEffect(() => {
obtenerProductos()
},[])

const obtenerProductos = async() => {
  //solicitar datos a backend
 try{ const respuesta = await listaProductos()
  //2-verificar que los datos llegaron correctamente
  if(respuesta && respuesta.status === 200){ 
    const datos = await respuesta.json();
  //3-cargo los productos en el state
  setProducts(datos)
  }else{
    console.warn("No se pudieron cargar los productos o la lista esta vacia")
  }
}catch(error){
  console.error("Error al obtener productos:",error);
}
}
  return (
    <>
      <section className="container w-75 h-50">
        <div className="d-flex justify-content-between align-items-center mt-5">
          <h1 className="display-4 ">Productos disponibles</h1>
          <div>
            <Link className="btn btn-primary me-2" to={"/administrador/crear"}>
              <i className="bi bi-file-earmark-plus"></i>
            </Link>
           </div>
        </div>
       <hr />
      <Table responsive striped bordered hover variant="dark">
        <thead>
          <tr className="text-center">
            <th>#</th>
            <th>Producto</th>
            <th>Precio</th>
            <th>URL de Imagen</th>
            <th>Categoria</th>
            <th>Opciones</th>
          </tr>
        </thead>
        <tbody>   
           {
            products.map((itemProducto, indice)=> <ItemProducto itemProducto={itemProducto} key={itemProducto._id} borrarProducto={
              borrarProductoAPI
            } fila={indice + 1} setProducts={setProducts}></ItemProducto>)
          }</tbody>
      </Table>
     </section>
    </>
  );
};

export default Administrador;
