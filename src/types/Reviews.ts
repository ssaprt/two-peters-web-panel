export interface Review {
  id: number;
  entity_type: string;
  entity_id: number;
  parent_id: number | null;
  visitor_id: string;
  entity_name?: string;
  entity_type_label?: string;
  visitor_name: string | null;
  visitor_email: string | null;
  rating: number | null;
  text: string;
  status: "pending" | "approved" | "rejected";
  created_at: string;
  updated_at: string | null;
  is_admin: boolean | null;
  replies: Review[];
}
