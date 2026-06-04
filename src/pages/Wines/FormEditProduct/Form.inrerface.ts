import { Award } from "@/stores/AwardsStore";

export interface FormValues {
  id: number;
  parent_category: number;
  active: 0 | 1;
  img: string;
  name_wine: string;
  description: string;
  type: string;
  sort: string;
  origin: number | null;
  spirt: string;
  seading: string;
  mass: number | null;
  sertificat: string;
  price: number | null;
  buy?: 0 | 1;
  awards?: Award[] | null;
  cashe?: number;
  //изображение
  file_product?: File | null;
  file_sertificate?: File | null;
}
