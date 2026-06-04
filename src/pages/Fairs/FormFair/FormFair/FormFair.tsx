import { observer } from "mobx-react-lite";
import styles from "./FormFair.module.css";
import { formFairStore } from "@/stores/FormFair";
import { FairsStore } from "@/stores/FairsStore";
import { Popup } from "./Popup";
import { useFormFair } from "@/hooks/Fairs/useFormFair";
import { LeftColumn } from "./LeftColumn";
import { CenterColumn } from "./CenterColumn";

interface FormFairComponentProps {
  backAction: () => void;
}

export const FormFairComponent = observer(({ backAction }: FormFairComponentProps) => {
  const { preview, changeFile, handleClear, file } = useFormFair();

  const img = preview
    ? preview
    : formFairStore.img
      ? `${FairsStore.path}${formFairStore.id}/${formFairStore.img}`
      : FairsStore.default;

  return (
    <div className={styles.root}>
      <LeftColumn file={file} img={img} changeFile={changeFile} handleClear={handleClear} />
      <CenterColumn backAction={backAction} />

      <Popup img={img} />
    </div>
  );
});
