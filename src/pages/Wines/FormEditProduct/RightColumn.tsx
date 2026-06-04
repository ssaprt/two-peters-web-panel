import { observer } from "mobx-react-lite";
import styles from "./FormEditProduct.module.css";
import { DefaultReference } from "@/components/reference/DefaultReference/DefaultReference";
import CertificateIcon from "@/assets/icons/common/certificate.svg?react";
import { TextAreaWithScrollBar } from "@/components/textarea/TextAreaWithScrollBar/TextAreaWithScrollBar";
import { SaveButton } from "@/components/button/SaveEditCancel/SaveButton";
import { CancelButton } from "@/components/button/SaveEditCancel/CancelButton";
import { SaveOutlined } from "@ant-design/icons";
import { editAndAddProductStore } from "@/stores/EditAndAddProductStore";
import { UsersPermissions } from "@/types/Permissions.interface";
import { FullOverlayModalsControl } from "@/stores/FullOverlayModalsControl";
import { FormValues } from "./Form.inrerface";
import { useFormContext } from "react-hook-form";

interface RightColumnProps {
  product: FormValues;
  sertificateFile: File | null;
  sertificateChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  permissions: UsersPermissions;
  modalData: FullOverlayModalsControl;
  backAction: () => void;
}

export const RightColumn = observer(
  ({ product, sertificateFile, sertificateChange, permissions, modalData, backAction }: RightColumnProps) => {
    const { setValue } = useFormContext<FormValues>();

    return (
      <div className={styles.rightCollumn}>
        <div className={styles.sertificate}>
          <span style={{ width: "100%", marginBottom: "2px" }} className={styles.descriptionHeader}>
            Сертификат
          </span>
          <DefaultReference
            icon={<CertificateIcon />}
            title="Статус сертификата"
            style={{
              width: "100%",
              margin: "2px 0px",
              color:
                product.sertificat || sertificateFile ? "var(--global-color-link)" : "var(--danger-color)",
            }}
          >
            {product.sertificat || sertificateFile ? "Сертификат загружен" : "Сертификат отсутствует"}
          </DefaultReference>
          <label
            className={styles.label}
            htmlFor={`sertificate-wine-${product.id}`}
            style={{
              margin: "2px 0px 4px 0px",
            }}
          >
            Загрузить новый сертификат
          </label>
          <input
            accept=".pdf"
            type="file"
            id={`sertificate-wine-${product.id}`}
            onChange={sertificateChange}
            hidden
          />
        </div>

        <span className={styles.descriptionHeader}>Описание</span>
        <TextAreaWithScrollBar backValue={(e) => setValue("description", e)} style={{ marginTop: "10px" }}>
          {product.description}
        </TextAreaWithScrollBar>
        <DefaultReference style={{ width: "100%" }}>
          Описание продукта должно содержать ключевую информацию о товаре. Короткое описание, а так же
          дублирующее описание других товаров плохо продвигает в поиске сайт
        </DefaultReference>
        <div className={styles.sectionButtons}>
          <SaveButton type="submit" disabled={!permissions.edit} icon={<SaveOutlined />}>
            Сохранить
          </SaveButton>
          <CancelButton
            type="button"
            onClick={() => {
              backAction();
              modalData.isHide();
              editAndAddProductStore.clear();
            }}
          >
            Отменить
          </CancelButton>
        </div>
      </div>
    );
  },
);
