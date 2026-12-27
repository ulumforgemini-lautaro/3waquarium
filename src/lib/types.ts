export interface StoreInfo {
	name: string;
	city: string;
	province: string;
	whatsappNumber: string;
	whatsappGreeting?: string;
}

export interface Category {
	id: string;
	name: string;
	shortName: string;
	icon: string;
	iconImage?: string;
	description: string;
}

export interface Product {
	id: string;
	name: string;
	category: string;
	price: number;
	oldPrice?: number;
	rating?: number;
	reviewCount?: number;
	stock: number;
	badge?: string;
	featured?: boolean;
	bestseller?: boolean;
	image: string;
	description: string;
	details?: string[];
}

export interface Promotion {
	id?: string;
	title?: string;
	description?: string;
	active?: boolean;
	label?: string;
	productIds?: string[];
}

export interface CollectionItem {
	title: string;
	subtitle: string;
	category: string;
	image: string;
}

export interface Guide {
	title: string;
	category: string;
	icon: string;
	description: string;
}

export interface Testimonial {
	name: string;
	location: string;
	rating: number;
	text: string;
}

export interface Policies {
	shipping?: string;
	payment?: string;
	liveAnimals?: string;
	complaints?: string;
}

export interface StoreData {
	store: StoreInfo;
	categories: Category[];
	products: Product[];
	promotions: Promotion[];
	collections: CollectionItem[];
	guides: Guide[];
	testimonials: Testimonial[];
	policies: Policies;
}

export interface CartEntry {
	product: Product;
	quantity: number;
}

export interface CartCustomer {
	name?: string;
	email?: string;
	phone?: string;
	address?: string;
}
