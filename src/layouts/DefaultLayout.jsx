import { Outlet } from "react-router-dom";
import NavBar from "../Components/NavBar";

function DefaultLayout(){
    return <>
     <header>

     <NavBar/>
     </header>

<main>
    <Outlet/>
</main>

    </>
} export default DefaultLayout;