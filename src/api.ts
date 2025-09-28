import axios from "axios";
import { Product, Category } from "./types";

const API_BASE = "https://api.escuelajs.co/api/v1";

export const api = {
	// Get all products
	getProducts: async (params?: {
		title?: string;
		categoryId?: string;
	}): Promise<Product[]> => {
		const response = await axios.get(`${API_BASE}/products`, { params });
		return response.data;
	},

	// Get single product
	getProduct: async (id: string): Promise<Product> => {
		const response = await axios.get(`${API_BASE}/products/${id}`);
		return response.data;
	},

	// Get all categories
	getCategories: async (): Promise<Category[]> => {
		const response = await axios.get(`${API_BASE}/categories`);
		return response.data;
	},

	// Get products by category
	getProductsByCategory: async (categoryId: string): Promise<Product[]> => {
		const response = await axios.get(
			`${API_BASE}/categories/${categoryId}/products`
		);
		return response.data;
	},
};
