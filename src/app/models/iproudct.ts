import { ICategory } from "./icategory";

export interface Iproudct {
    id: number;
    name: string;
    price: number;
    quantity: number;
    imgUrl: string;
    description: string;
    category: ICategory;
    images?: string[]; // صور ثانوية للـ thumbnails


}
