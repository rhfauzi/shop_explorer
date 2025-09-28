import React, {
	createContext,
	useContext,
	useReducer,
	useEffect,
	ReactNode,
} from "react";
import { CartItem, Product } from "../types";

interface CartState {
	items: CartItem[];
	total: number;
}

type CartAction =
	| { type: "ADD_ITEM"; payload: Product }
	| { type: "REMOVE_ITEM"; payload: number }
	| { type: "UPDATE_QUANTITY"; payload: { id: number; quantity: number } }
	| { type: "CLEAR_CART" }
	| { type: "LOAD_CART"; payload: CartItem[] };

interface CartContextType {
	state: CartState;
	addItem: (product: Product) => void;
	removeItem: (productId: number) => void;
	updateQuantity: (productId: number, quantity: number) => void;
	clearCart: () => void;
	getTotalItems: () => number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

const cartReducer = (state: CartState, action: CartAction): CartState => {
	switch (action.type) {
		case "ADD_ITEM": {
			const existingItem = state.items.find(
				(item) => item.id === action.payload.id
			);
			let newItems: CartItem[];

			if (existingItem) {
				newItems = state.items.map((item) =>
					item.id === action.payload.id
						? { ...item, quantity: item.quantity + 1 }
						: item
				);
			} else {
				newItems = [...state.items, { ...action.payload, quantity: 1 }];
			}

			const total = newItems.reduce(
				(sum, item) => sum + item.price * item.quantity,
				0
			);
			return { items: newItems, total };
		}

		case "REMOVE_ITEM": {
			const newItems = state.items.filter((item) => item.id !== action.payload);
			const total = newItems.reduce(
				(sum, item) => sum + item.price * item.quantity,
				0
			);
			return { items: newItems, total };
		}

		case "UPDATE_QUANTITY": {
			const { id, quantity } = action.payload;
			if (quantity === 0) {
				return cartReducer(state, { type: "REMOVE_ITEM", payload: id });
			}

			const newItems = state.items.map((item) =>
				item.id === id ? { ...item, quantity } : item
			);
			const total = newItems.reduce(
				(sum, item) => sum + item.price * item.quantity,
				0
			);
			return { items: newItems, total };
		}

		case "CLEAR_CART":
			return { items: [], total: 0 };

		case "LOAD_CART":
			const total = action.payload.reduce(
				(sum, item) => sum + item.price * item.quantity,
				0
			);
			return { items: action.payload, total };

		default:
			return state;
	}
};

const initialState: CartState = {
	items: [],
	total: 0,
};

export const CartProvider: React.FC<{ children: ReactNode }> = ({
	children,
}) => {
	const [state, dispatch] = useReducer(cartReducer, initialState);

	// Load cart from localStorage
	useEffect(() => {
		const savedCart = localStorage.getItem("shopExplorerCart");
		if (savedCart) {
			try {
				const cartItems: CartItem[] = JSON.parse(savedCart);
				dispatch({ type: "LOAD_CART", payload: cartItems });
			} catch (error) {
				console.error("Error loading cart from localStorage:", error);
			}
		}
	}, []);

	// Save cart to localStorage
	useEffect(() => {
		localStorage.setItem("shopExplorerCart", JSON.stringify(state.items));
	}, [state.items]);

	const addItem = async (product: Product) => {
		const previousItems = [...state.items];

		dispatch({ type: "ADD_ITEM", payload: product });

		try {
			await new Promise((resolve) => setTimeout(resolve, 500));
		} catch (error) {
			console.error("Error adding to cart:", error);
			dispatch({ type: "LOAD_CART", payload: previousItems });
			throw error;
		}
	};

	const removeItem = (productId: number) => {
		dispatch({ type: "REMOVE_ITEM", payload: productId });
	};

	const updateQuantity = (productId: number, quantity: number) => {
		dispatch({ type: "UPDATE_QUANTITY", payload: { id: productId, quantity } });
	};

	const clearCart = () => {
		dispatch({ type: "CLEAR_CART" });
	};

	const getTotalItems = (): number => {
		return state.items.reduce((total, item) => total + item.quantity, 0);
	};

	return (
		<CartContext.Provider
			value={{
				state,
				addItem,
				removeItem,
				updateQuantity,
				clearCart,
				getTotalItems,
			}}
		>
			{children}
		</CartContext.Provider>
	);
};

export const useCart = (): CartContextType => {
	const context = useContext(CartContext);
	if (context === undefined) {
		throw new Error("useCart must be used within a CartProvider");
	}
	return context;
};
