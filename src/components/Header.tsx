import React from "react";
import { Link, useLocation } from "react-router-dom";
import { useCart } from "../contexts/CartContext";

const Header: React.FC = () => {
	const { getTotalItems } = useCart();
	const location = useLocation();

	return (
		<header className="app-header">
			<Link to="/" className="logo">
				<h1>Shop Explorer</h1>
			</Link>
			<nav className="nav">
				<Link
					to="/"
					className={`nav-link ${location.pathname === "/" ? "active" : ""}`}
				>
					Products
				</Link>
				<Link
					to="/cart"
					className={`nav-link cart-button ${
						location.pathname === "/cart" ? "active" : ""
					}`}
				>
					Cart ({getTotalItems()})
				</Link>
			</nav>
		</header>
	);
};

export default Header;
