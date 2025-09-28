import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../contexts/CartContext";

const Cart: React.FC = () => {
	const { state, updateQuantity, removeItem, clearCart } = useCart();
	const navigate = useNavigate();

	const handleUpdateQuantity = (productId: number, newQuantity: number) => {
		updateQuantity(productId, newQuantity);
	};

	const handleRemoveItem = (productId: number) => {
		removeItem(productId);
	};

	const handleClearCart = () => {
		clearCart();
	};

	if (state.items.length === 0) {
		return (
			<div className="cart">
				<div className="cart-header">
					<h2>Shopping Cart</h2>
					<Link to="/" className="close-button">
						×
					</Link>
				</div>
				<div className="empty-cart">
					<p>Your cart is empty</p>
					<Link to="/" className="continue-shopping">
						Continue Shopping
					</Link>
				</div>
			</div>
		);
	}

	return (
		<div className="cart">
			<div className="cart-header">
				<h2>Shopping Cart</h2>
				<Link to="/" className="close-button">
					x
				</Link>
			</div>

			<div className="cart-items">
				{state.items.map((item) => (
					<div key={item.id} className="cart-item">
						<Link to={`/product/${item.id}`}>
							<img src={item.images[0]} alt={item.title} />
						</Link>
						<div className="item-info">
							<Link to={`/product/${item.id}`}>
								<h4>{item.title}</h4>
							</Link>
							<p>${item.price}</p>
						</div>
						<div className="quantity-controls">
							<button
								onClick={() => handleUpdateQuantity(item.id, item.quantity - 1)}
								className="quantity-btn"
							>
								-
							</button>
							<span className="quantity">{item.quantity}</span>
							<button
								onClick={() => handleUpdateQuantity(item.id, item.quantity + 1)}
								className="quantity-btn"
							>
								+
							</button>
						</div>
						<button
							onClick={() => handleRemoveItem(item.id)}
							className="remove-btn"
						>
							Remove
						</button>
					</div>
				))}
			</div>

			<div className="cart-summary">
				<div className="cart-actions">
					<button onClick={handleClearCart} className="clear-cart-btn">
						Clear Cart
					</button>
				</div>
				<div className="subtotal">Total: ${state.total.toFixed(2)}</div>
				<button
					className="checkout-btn"
					onClick={() => alert("Checkout Success!")}
				>
					Proceed to Checkout
				</button>
				<Link to="/" className="continue-shopping">
					Continue Shopping
				</Link>
			</div>
		</div>
	);
};

export default Cart;
