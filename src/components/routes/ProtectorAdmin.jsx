import { Navigate, Outlet } from "react-router";

const ProtectorAdmin=({usuarioLogueado})=>{
    if(!usuarioLogueado){
      return <Navigate to={"/login"} />
    }
    return <Outlet/>//componente de react-router que renderiza las rutas dentro de <Route></Route>
}

export default ProtectorAdmin;