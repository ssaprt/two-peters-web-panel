export type NoteElementType = {
  id: number;
  type: "text" | "image";
  content: string;
  file?: File | null;
  preview?: string | null;
};

export type NoteType = {
  id: number;
  title: string;
  version: number;
  date_create: string;
  viewers: string[];
  elements: NoteElementType[];
};
