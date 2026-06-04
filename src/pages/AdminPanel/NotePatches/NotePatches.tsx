import { observer } from "mobx-react-lite";
import { useEffect, useState } from "react";
import { formNotesStore, Note, notesStore } from "@/stores/NotesStore";
import { NotFound } from "@/components/emptyPlaceholders/NotFound/NotFound";
import { PagesBody } from "@/components/overlays/OverlayPages/PagesBody";
import { PagesBox } from "@/components/overlays/OverlayPages/PagesBox";
import { Item } from "./Item";
import PrisonerIcon from "@/assets/icons/admin/prisoner.svg?react";
import PlusIcon from "@/assets/icons/common/plus.svg?react";
import { useNotesContext } from "@/hooks/Addresses/useNotesContext";
import { userStore } from "@/stores/UserStore";
import { notesSearcherStore } from "@/stores/SearcherStore";
import { PagesHeader } from "@/components/overlays/OverlayPages/PagesHeader";
import { TematicalColorButton } from "@/components/button/TematicalColorButton/TematicalColorButton";
import { BreadCrumbs } from "@/components/breadcrumbs/BreadCrumbs";
import { DefaultLoader } from "@/components/loaders/DefaultLoader/DefaultLoader";
import { Popup } from "./Popup";

export const NotePatches = observer(() => {
  const breadCrumbs = useNotesContext();
  const [hideLoader, setHideLoader] = useState(false);

  const isReady = notesStore.instanceLoadable.getLoadStore;

  useEffect(() => {
    notesStore.instanceLoadable.initReaction();
    return () => {
      notesStore.instanceLoadable.destroy();
    };
  }, []);

  return userStore.isAdmin ? (
    isReady && [
      <PagesBox key="notePatches">
        <PagesHeader
          searcherStore={notesSearcherStore}
          sort={{
            whoSort: [
              { name: "NAME", name_field: "title" },
              { name: "ID", name_field: "id" },
            ],
            arraySort: notesSearcherStore.filterList,
            returnSort: (sorted, sortFn) => {
              breadCrumbs.sortFn = sortFn;
              breadCrumbs.setItems<Note>(sorted as Note[]);
            },
          }}
        >
          <TematicalColorButton onClick={() => formNotesStore.modal.isOpen()} icon={<PlusIcon />}>
            Добавить обновления
          </TematicalColorButton>
        </PagesHeader>
        <PagesBody>
          <BreadCrumbs breadCrumbs={breadCrumbs} />
          {breadCrumbs.currentItems.length ? (
            <>
              {breadCrumbs.currentItems.map((item) => (
                <Item editMode={false} key={item.id} item={item} />
              ))}
              <BreadCrumbs breadCrumbs={breadCrumbs} />
            </>
          ) : (
            <NotFound />
          )}
          <BreadCrumbs breadCrumbs={breadCrumbs} />
          {!hideLoader && (
            <DefaultLoader
              key="loaderPatches"
              elementIsReady={isReady}
              callBackEndAnimation={() => setHideLoader(true)}
            />
          )}
        </PagesBody>
      </PagesBox>,
      <Popup key={"isPopup"} />,
    ]
  ) : (
    <NotFound title="Вы не администратор" icon={<PrisonerIcon />} />
  );
});
