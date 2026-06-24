import { Outlet } from "react-router-dom";

function DefaultLayout(){
    return <>
     <header>

     <h1>layout6</h1>
     </header>

<main>
    <Outlet/>
</main>

    </>
} export default DefaultLayout;