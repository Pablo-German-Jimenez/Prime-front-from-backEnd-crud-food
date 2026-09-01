import { Form, Button } from "react-bootstrap";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router";
import Swal from "sweetalert2";
import { crearProducto } from "../../helpers/queries";

const FormularioProductox = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm();

  const navigate = useNavigate();

  const onSubmit = async (producto) => {
    const respuesta = await crearProducto(producto);

    if (respuesta && respuesta.status === 201) {
      Swal.fire({
        title: "¡Producto creado!",
        text: `El producto "${producto.nombreProducto}" fue agregado exitosamente.`,
        icon: "success",
      });
      reset();
      navigate("/administrador");
    } else {
      Swal.fire({
        title: "Error",
        text: "No se pudo crear el producto. Intente nuevamente más tarde.",
        icon: "error",
      });
    }
  };

  return (
    <section className="container mainSection my-4">
      <h1 className="display-5 mt-3">Nuevo producto</h1>
      <hr />
      <Form onSubmit={handleSubmit(onSubmit)}>
        {/* Nombre del Producto */}
        <Form.Group className="mb-3" controlId="formNombre">
          <Form.Label>Producto*</Form.Label>
          <Form.Control
            type="text"
            placeholder="Ej: Hamburguesa con queso"
            {...register("nombreProducto", {
              required: "El nombre del producto es obligatorio",
              minLength: {
                value: 2,
                message: "Debe contener al menos 2 caracteres",
              },
              maxLength: {
                value: 50,
                message: "No puede superar los 50 caracteres",
              },
            })}
          />
          <Form.Text className="text-danger">
            {errors.nombreProducto?.message}
          </Form.Text>
        </Form.Group>

        {/* Precio */}
        <Form.Group className="mb-3" controlId="formPrecio">
          <Form.Label>Precio*</Form.Label>
          <Form.Control
            type="number"
            placeholder="Ej: 4500"
            {...register("precio", {
              required: "El precio es obligatorio",
              min: {
                value: 50,
                message: "El precio mínimo es $50",
              },
              max: {
                value: 50000,
                message: "El precio máximo es $50.000",
              },
            })}
          />
          <Form.Text className="text-danger">
            {errors.precio?.message}
          </Form.Text>
        </Form.Group>

        {/* Imagen */}
        <Form.Group className="mb-3" controlId="formImagen">
          <Form.Label>Imagen URL*</Form.Label>
          <Form.Control
            type="text"
            placeholder="Ej: https://images.com/burger.jpg"
            {...register("imagen", {
              required: "La URL de la imagen es obligatoria",
              pattern: {
                value: /(http(s?):)([/|.|\w|\s|-])*\.(?:jpg|jpeg|gif|png|webp)/,
                message: "Debe ser una URL válida terminada en .jpg, .jpeg, .png o .webp",
              },
            })}
          />
          <Form.Text className="text-danger">
            {errors.imagen?.message}
          </Form.Text>
        </Form.Group>

        {/* Categoría */}
        <Form.Group className="mb-3" controlId="formCategoria">
          <Form.Label>Categoría*</Form.Label>
          <Form.Select
            {...register("categoria", {
              required: "Debe seleccionar una categoría",
            })}
          >
            <option value="">Seleccione una opción</option>
            <option value="Acompañamientos">Acompañamientos</option>
            <option value="Bebidas">Bebidas</option>
            <option value="Ensaladas">Ensaladas</option>
            <option value="Hamburguesas">Hamburguesas</option>
            <option value="Postres">Postres</option>
            <option value="Pizzas">Pizzas</option>
            <option value="Sándwiches y Wraps">Sándwiches y Wraps</option>
            <option value="Veggie/Vegana">Veggie/Vegana</option>            
          </Form.Select>
          <Form.Text className="text-danger">
            {errors.categoria?.message}
          </Form.Text>
          <Form.Label>Descripción breve*</Form.Label>
  <Form.Control
    as="textarea"
    rows={2}
    placeholder="Ej: Medallón de carne con queso cheddar"
    {...register("descripcion_breve", {
      required: "La descripción breve es obligatoria",
      minLength: { value: 5, message: "Mínimo 5 caracteres" },
      maxLength: { value: 200, message: "Máximo 200 caracteres" },
    })}
  />
  <Form.Text className="text-danger">{errors.descripcion_breve?.message}</Form.Text>
</Form.Group>

{/* Descripción Amplia */}
<Form.Group className="mb-3" controlId="formDescAmplia">
  <Form.Label>Descripción amplia*</Form.Label>
  <Form.Control
    as="textarea"
    rows={3}
    placeholder="Ej: Pan brioche artesanal, doble medallón de carne vacuna de 120g..."
    {...register("descripcion_amplia", {
      required: "La descripción amplia es obligatoria",
      minLength: { value: 10, message: "Mínimo 10 caracteres" },
      maxLength: { value: 500, message: "Máximo 500 caracteres" },
    })}
  />
  <Form.Text className="text-danger">{errors.descripcion_amplia?.message}</Form.Text>
        </Form.Group>

        <Button variant="primary" type="submit">
          Guardar
        </Button>
      </Form>
    </section>
  );
};

export default FormularioProductox;