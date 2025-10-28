import { Button } from "react-bootstrap";
import { Link } from "react-router";
import Swal from "sweetalert2";
import { listaProductos, borrarProductoAPI } from "../../../helpers/queries";



const ItemProducto = ({ itemProducto, fila , setProducts }) => {
  const eliminarProducto = () => {
    Swal.fire({
      title: "¿Estas seguro de eliminar?",
      text: "No se puede revertir este paso posteriormente",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#198754",
      cancelButtonColor: "#d33",
      confirmButtonText: "Borrar",
      cancelButtonText: "Cancelar",
    }).then( async (result) => {
      if (result.isConfirmed) {
        const respuesta = await borrarProductoAPI(itemProducto._id)
        if (respuesta.status===200) {
          Swal.fire({
            title: "Producto eliminado",
            text: `El producto eliminado correctamente king`,
            icon: "success",
          })
          ;const respuestaProductos = await listaProductos()
          if(respuestaProductos.status ===200){
            const productosRestantes = await respuestaProductos.json()
            setProducts(productosRestantes)
          }
        }else{
          Swal.fire({
            title: "Producto no fue eliminado",
            text: `El producto no fué eliminado exitosamente bro`,
            icon: "error",
          })
        }
      }
    });
  };

  return (
    <tr>
      <td className="text-center">{fila}</td>
      <td>{itemProducto.nombreProducto}</td>
      <td className="text-end">{itemProducto.precio}</td>
      <td className="text-center">
        <img
          src={itemProducto.imagen}
          className="img-thumbnail"
          alt={itemProducto.nombreProducto}
        ></img>
      </td>
      <td>{itemProducto.categoria}</td>
      <td className="text-center">
        <Link className="me-lg-2 btn btn-warning" to={`/administrador/editar/${itemProducto._id}`}>
          <i className="bi bi-pencil-square"></i>
        </Link>
        <Button variant="danger" onClick={eliminarProducto}>
          <i className="bi bi-trash"></i>
        </Button>
      </td>
    </tr>
  );
};

export default ItemProducto;