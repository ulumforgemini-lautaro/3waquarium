// See https://svelte.dev/docs/kit/types#app.d.ts
// for information about these interfaces
import type { StoreData } from '#lib/types';

declare global {
	namespace App {
		// interface Error {}
		// interface Locals {}
		interface PageData {
			store: StoreData;
			siteUrl: string;
		}
		// interface PageState {}
		// interface Platform {}
	}
}

export {};
