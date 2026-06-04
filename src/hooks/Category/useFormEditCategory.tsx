import { CategoriesStore, Category } from "@/stores/CategoriesStore";
import { coversStore, substratesStore } from "@/stores/CoversOrSubstratesStore";
import { formActionsCategoryStore } from "@/stores/FormActionsCategoryStore";
import { useEffect } from "react";

export const useFormEditCategory = (
  category: Category,
  clearCover: () => void,
  clearSubstrate: () => void,
  changeCover: (e: React.ChangeEvent<HTMLInputElement>) => void,
  changeSubstrate: (e: React.ChangeEvent<HTMLInputElement>) => void,
  fileCover: File | null,
  fileSubstrate: File | null,
  previewCover: string | null,
  previewSubstrate: string | null,
) => {
  useEffect(() => {
    coversStore.initInstances();
    substratesStore.initInstances();

    formActionsCategoryStore.setAnyFields("id", category.id);
    formActionsCategoryStore.setAnyFields("active", category.active);
    formActionsCategoryStore.setAnyFields("name", category.name);
    formActionsCategoryStore.setAnyFields("cover", category.cover);
    formActionsCategoryStore.setAnyFields("substrate", category.substrate);
    formActionsCategoryStore.setAnyFields("new_category", category.new_category);

    return () => {
      formActionsCategoryStore.clear();
      clearCover();
      clearSubstrate();
    };
  }, []);

  useEffect(() => {
    formActionsCategoryStore.setAnyFields("cover_file", fileCover);
    formActionsCategoryStore.setAnyFields("substrate_file", fileSubstrate);
  }, [fileCover, fileSubstrate]);

  const handleChangeCover = (e: React.ChangeEvent<HTMLInputElement>) => {
    changeCover(e);
    formActionsCategoryStore.setAnyFields("cover_file", e.target.files![0]);
    e.target.value = "";
  };

  const handleChangeSubstrate = (e: React.ChangeEvent<HTMLInputElement>) => {
    changeSubstrate(e);
    formActionsCategoryStore.setAnyFields("substrate_file", e.target.files![0]);
    e.target.value = "";
  };

  const finalPreview = {
    cover: previewCover
      ? previewCover
      : category.new_category
        ? `${CategoriesStore.defaultCover}default.png`
        : `${CategoriesStore.path}${category.id}/${category.cover}`,

    substrate: previewSubstrate
      ? previewSubstrate
      : category.new_category
        ? `${CategoriesStore.defaultSubstrate}default.png`
        : `${CategoriesStore.path}${category.id}/${category.substrate}?v=${category.cashe}`,
  };

  return {
    handleChangeCover,
    handleChangeSubstrate,
    finalPreview,
  };
};
