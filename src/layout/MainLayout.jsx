import { Outlet } from "react-router-dom";


const MainLayout = () => {
    return (
        <div>
            <header>
                <h1>My E-commerce Site</h1>
            </header>
            <main>
                <Outlet />
            </main>
            <footer>
                <p>&copy; 2023 My E-commerce Site</p>
            </footer>
        </div>
    );
};

export default MainLayout;