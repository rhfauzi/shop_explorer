import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Product, Category } from "../types";
import { api } from "../api";
import { useCart } from "../contexts/CartContext";

const ProductList: React.FC = () => {
	const [products, setProducts] = useState<Product[]>([]);
	const [categories, setCategories] = useState<Category[]>([]);
	const [loading, setLoading] = useState<boolean>(false);
	const [searchTerm, setSearchTerm] = useState<string>("");
	const [selectedCategory, setSelectedCategory] = useState<string>("");
	const { addItem } = useCart();

	useEffect(() => {
		const fetchCategories = async () => {
			try {
				const categoriesData = await api.getCategories();
				setCategories(categoriesData);
			} catch (error) {
				console.error("Error fetching categories:", error);
			}
		};
		fetchCategories();
	}, []);

	useEffect(() => {
		const fetchProducts = async () => {
			setLoading(true);
			try {
				const params: { title?: string; categoryId?: string } = {};
				if (searchTerm) params.title = searchTerm;
				if (selectedCategory) params.categoryId = selectedCategory;

				const productsData = await api.getProducts(params);
				setProducts(productsData);
			} catch (error) {
				console.error("Error fetching products:", error);
			} finally {
				setLoading(false);
			}
		};

		fetchProducts();
	}, [searchTerm, selectedCategory]);

	const handleAddToCart = async (product: Product) => {
		try {
			await addItem(product);
		} catch (error) {
			alert("Failed to add item to cart. Please try again.");
		}
	};

	return (
		<div className="product-list">
			<div className="filters">
				<input
					type="text"
					placeholder="Search products..."
					value={searchTerm}
					onChange={(e) => setSearchTerm(e.target.value)}
					className="search-input"
				/>
				<select
					value={selectedCategory}
					onChange={(e) => setSelectedCategory(e.target.value)}
					className="category-select"
				>
					<option value="">All Categories</option>
					{categories.map((category) => (
						<option key={category.id} value={category.id}>
							{category.name}
						</option>
					))}
				</select>
			</div>

			{loading ? (
				<div className="loading">Loading products...</div>
			) : (
				<div className="products-grid">
					{products.map((product) => (
						<div key={product.id} className="product-card">
							<Link to={`/product/${product.id}`}>
								<img
									src={product.images[0]}
									alt={product.title}
									className="product-image"
								/>
							</Link>
							<div className="product-info">
								<Link to={`/product/${product.id}`} className="product-title">
									<h3>{product.title}</h3>
								</Link>
								<p className="product-price">${product.price}</p>
								<p className="product-category">{product.category?.name}</p>
								<p className="product-description">
									{product.description.substring(0, 100)}...
								</p>
								<button
									onClick={() => handleAddToCart(product)}
									className="add-to-cart-btn"
								>
									Add to Cart
								</button>
							</div>
						</div>
					))}
				</div>
			)}
		</div>
	);
};

export default ProductList;
