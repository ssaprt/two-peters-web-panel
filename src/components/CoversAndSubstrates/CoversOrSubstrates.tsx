import styles from "./CoversOrSubstrates.module.css";
import { useImagePreview } from "@/hooks/useImagePreview";
import { PagesBox } from "@/components/overlays/OverlayPages/PagesBox";
import { PagesHeader } from "@/components/overlays/OverlayPages/PagesHeader";
import { TematicalColorButton } from "@/components/button/TematicalColorButton/TematicalColorButton";
import PlusIcon from "@/assets/icons/common/plus.svg?react";
import { PagesBody } from "@/components/overlays/OverlayPages/PagesBody";
import { BreadCrumbs } from "@/components/breadcrumbs/BreadCrumbs";
import { useEffect } from "react";

import { observer } from "mobx-react-lite";
import { Item } from "./Item";
import { BreadCrumbsStorage } from "@/stores/BreadCrumbsStorage";
import { CoversOrSubstratesStore } from "@/stores/CoversOrSubstratesStore";

interface Props {
  instanceStore: CoversOrSubstratesStore;
  breadCrumbs: BreadCrumbsStorage;
  header: "Добавить подложку" | "Добавить обложку";
  children?: React.ReactNode;
}

export const CoversOrSubstrates = observer(({ instanceStore, breadCrumbs, header, children }: Props) => {
  const { file, change, clear } = useImagePreview();
  useEffect(() => {
    breadCrumbs.setItems(instanceStore.instances);
    console.log(breadCrumbs.currentItems);
  }, [instanceStore.instances.length, breadCrumbs.setItems]);

  useEffect(() => {
    if (file) instanceStore.addInstance(file);
    clear();
    return () => {
      clear();
    };
  }, [file]);

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    change(e);
    e.target.value = "";
  };

  const handleDelete = (filename: string) => {
    instanceStore.deleteInstance(filename);
  };

  return (
    <PagesBox>
      <PagesHeader>
        <span className={styles.topInfo}>
          {header === "Добавить подложку"
            ? "Коллекция подложек для категорий"
            : "Коллекция обложек для категорий"}
        </span>
        <TematicalColorButton icon={<PlusIcon />}>
          {header}
          <input
            type="file"
            accept="image/*"
            hidden
            id={`id-${instanceStore.type}`}
            onChange={handleFileSelect}
          />
          <label htmlFor={`id-${instanceStore.type}`}></label>
        </TematicalColorButton>
      </PagesHeader>
      <PagesBody>
        {children}

        <div className={styles.instanceList}>
          {breadCrumbs.currentItems.map((instance) => (
            <Item
              canDelete={instanceStore.getCanAction}
              key={instance.filename}
              instance={instance}
              handleDelete={handleDelete}
              exampleProductPath={
                instance.type === "substrate" ? CoversOrSubstratesStore.exampleProduct : undefined
              }
            />
          ))}
          <BreadCrumbs breadCrumbs={breadCrumbs} />
        </div>
      </PagesBody>
    </PagesBox>
  );
});
