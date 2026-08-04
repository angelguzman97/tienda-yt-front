import { Outlet } from "react-router-dom";
import { NavBar } from "./NavBar";

export const Layout = () => {
    return (
        <>
            <NavBar />
            <div className="container" style={{margin: 140, alignContent: 'center'}}>
                <Outlet />
            </div>
        </>
    )
}


