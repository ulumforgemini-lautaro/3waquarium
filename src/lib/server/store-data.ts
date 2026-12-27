import rawStoreData from '../../../static/data/store-data.json';
import type { StoreData } from '#lib/types';

/**
 * Satu sumber data statis toko. Berkas JSON tetap berada di
 * `static/data/store-data.json` sehingga dapat diakses langsung di
 * `/data/store-data.json`, sementara SSR memakai objek yang sama.
 */
export const storeData = rawStoreData as unknown as StoreData;
