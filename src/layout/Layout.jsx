import { Outlet } from "react-router-dom";
import Header from "../componetes/header/Header";
import Footer from "../componetes/footer/Footer";

export default function Layout() {
    return (
        <div className="min-h-screen flex flex-col bg-gray-50">
            <Header />

            <main className="flex-1 w-full">
                <Outlet />
            </main>

            <Footer />
        </div>
    );
}