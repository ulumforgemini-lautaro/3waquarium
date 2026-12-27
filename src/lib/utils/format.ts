import type { Category, StoreData } from '#lib/types';

export const rupiah = new Intl.NumberFormat('id-ID', {
	style: 'currency',
	currency: 'IDR',
	maximumFractionDigits: 0
});

export function formatRupiah(value: number): string {
	return rupiah.format(value);
}

export function getCategoryName(categories: Category[] | undefined, id: string): string {
	return categories?.find((category) => category.id === id)?.shortName ?? 'Pilihan';
}

export function getCategory(categories: Category[] | undefined, id: string): Category | undefined {
	return categories?.find((category) => category.id === id);
}

export function getProduct(data: StoreData | null | undefined, id: string) {
	return data?.products?.find((product) => product.id === id);
}

export function formatCount(count: number): string {
	return count > 99 ? '99+' : String(count);
}
