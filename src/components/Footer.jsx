import { Link } from "react-router";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 text-gray-300 py-8 px-4">
      <div className="max-w-5xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
        <h2 className="text-xl font-bold text-white">Delivery App</h2>

        <nav className="flex gap-4">
          <Link to="/" className="hover:text-white">Home</Link>
          <Link to="/menu" className="hover:text-white">Menu</Link>
          <Link to="/cart" className="hover:text-white">Cart</Link>
          <Link to="/orders" className="hover:text-white">Orders</Link>
        </nav>

        <p className="text-sm">© {year} Delivery App</p>
      </div>
    </footer>
  );
}