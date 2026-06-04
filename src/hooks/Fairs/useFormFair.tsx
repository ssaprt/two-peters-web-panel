import { formFairStore } from "@/stores/FormFair";
import { useImagePreview } from "../useImagePreview";

export const useFormFair = () => {
  const { file, preview, clear, change } = useImagePreview();

  const changeFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    change(e);
    formFairStore.setAnyField({ img_file: e.target.files![0] });
    e.target.value = "";
  };

  const handleClear = () => {
    formFairStore.setAnyField({ img_file: null });
    clear();
  };

  return {
    changeFile,
    handleClear,
    file,
    preview,
  };
};
