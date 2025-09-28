export interface Product {
	id: number;
	title: string;
	price: number;
	description: string;
	images: string[];
	category: Category;
}

export interface Category {
	id: number;
	name: string;
	image: string;
	description: string;
}

export interface CartItem extends Product {
	quantity: number;
}

export interface Cart {
	items: CartItem[];
	total: number;
}
