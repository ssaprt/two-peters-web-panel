import { Note, notesStore } from "@/stores/NotesStore";
import { notesSearcherStore } from "@/stores/SearcherStore";
import { useEffect } from "react";
import { useBreadCrumbsNotes } from "../BreadCrumbs/useBreadcrumbsNotes";

export const useNotesContext = () => {
  // инициализация хлебных крошек
  const breadCrumbs = useBreadCrumbsNotes();
  const { filterList } = notesSearcherStore;

  useEffect(() => {
    breadCrumbs.setItems<Note>(filterList);
    //eslint-disable-next-line
    breadCrumbs.setItemsPerPage = 24;
  }, [filterList, breadCrumbs.setItems, notesStore.notes.length]);

  return breadCrumbs;
};
