import { Award } from "@/stores/AwardsStore";
import { Review } from "./Reviews";
export interface ProductInterface {
  id: number;
  parent_category: number;
  active: 0 | 1;
  img: string;
  name_wine: string;
  description: string;
  type: string;
  sort: string;
  origin: number;
  spirt: string;
  seading: string;
  mass: number;
  sertificat: string;
  price: number;
  old_price: number;
  adressess_sell: string;
  buy: 0 | 1;
  awards: Award[] | null;
  reviews?: Review[];
}
