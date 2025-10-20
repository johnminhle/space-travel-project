import { NavLink, Outlet } from "react-router-dom";
import "./RootLayout.css";
function RootLayout() {
    return (
        <div className="root-layout">
            <header>
                <nav>
                    <NavLink to="/">Home</NavLink>
                    <NavLink to="/planets">Planets</NavLink>
                    <NavLink to="/spacecrafts">Spacecrafts</NavLink>
                </nav>
            </header>
            <main>
                <Outlet/>
            </main>
        </div>
    )
}

export default RootLayout;