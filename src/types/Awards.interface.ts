export interface TableSelectProps {
  field: "fair_id" | "wine_id";
  ids: number[];
}

export interface AwardInterface {
  id: number;
  name: string;
  fair_id: number;
  wine_id: number;
  image_award: string;
  cashe?: number;
}
