export function readStorage<T>(key: string, fallback: T): T {
	try {
		const value = JSON.parse(localStorage.getItem(key) ?? 'null');
		return value ?? fallback;
	} catch {
		return fallback;
	}
}

export function writeStorage(key: string, value: unknown): void {
	try {
		localStorage.setItem(key, JSON.stringify(value));
	} catch {
		// Toko tetap dapat digunakan jika browser memblokir penyimpanan.
	}
}

export function normalizeFavorites(value: unknown): string[] {
	return Array.isArray(value) ? value.filter((id): id is string => typeof id === 'string') : [];
}
