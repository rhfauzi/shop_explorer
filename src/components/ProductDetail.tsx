import React, { useState, useEffect } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { Product } from "../types";
import { api } from "../api";
import { useCart } from "../contexts/CartContext";

const ProductDetail: React.FC = () => {
	const { id } = useParams<{ id: string }>();
	const navigate = useNavigate();
	const [product, setProduct] = useState<Product | null>(null);
	const [loading, setLoading] = useState<boolean>(true);
	const { addItem } = useCart();

	useEffect(() => {
		const fetchProduct = async () => {
			if (!id) return;

			setLoading(true);
			try {
				const productData = await api.getProduct(id);
				setProduct(productData);
			} catch (error) {
				console.error("Error fetching product:", error);
				navigate("/");
			} finally {
				setLoading(false);
			}
		};

		fetchProduct();
	}, [id, navigate]);

	const handleAddToCart = async () => {
		if (!product) return;

		try {
			await addItem(product);
		} catch (error) {
			alert("Failed to add item to cart. Please try again.");
		}
	};

	if (loading) {
		return <div className="loading">Loading product...</div>;
	}

	if (!product) {
		return <div className="error">Product not found</div>;
	}

	return (
		<div className="product-detail">
			<button onClick={() => navigate(-1)} className="back-button">
				← Back
			</button>
			<div className="detail-content">
				<div className="detail-images">
					{product.images.map((image, index) => (
						<img
							key={index}
							src={image}
							alt={`${product.title} ${index + 1}`}
						/>
					))}
				</div>
				<div className="detail-info">
					<h1>{product.title}</h1>
					<p className="detail-price">${product.price}</p>
					<p className="detail-category">Category: {product.category?.name}</p>
					<p className="detail-description">{product.description}</p>
					<button onClick={handleAddToCart} className="add-to-cart-btn large">
						Add to Cart
					</button>
				</div>
			</div>
		</div>
	);
};

export default ProductDetail;
