import { observer } from "mobx-react-lite";
import styles from "./Popup.module.css";
import { InputAndLabelTextBox } from "@/components/input/InputAndLabelTextBox/InputAndLabelTextBox";
import { tourContentState } from "@/stores/ComponentsState/ToursContentState";
import { DefaultReference } from "@/components/reference/DefaultReference/DefaultReference";
import { SaveButton } from "@/components/button/SaveEditCancel/SaveButton";
import { CancelButton } from "@/components/button/SaveEditCancel/CancelButton";
import { useTour } from "@/hooks/Tour/useTour";
import { SaveOutlined } from "@ant-design/icons";

export const Last = observer(() => {
  const onSave = useTour();

  return (
    <>
      <div className={styles.title}>
        <span>Название тура</span>
        <InputAndLabelTextBox
          props={{
            defaultValue: tourContentState.tour.title,
            required: true,
            placeholder: "",
            laceholder: "",
            onChange: (e: React.ChangeEvent<HTMLInputElement>) =>
              tourContentState.setAnyField("title", e.target.value),
          }}
          idAndForHTML="title"
          labelText="Название тура"
        />
      </div>
      <div className={styles.title}>
        <span>Место проведения</span>
        <InputAndLabelTextBox
          props={{
            defaultValue: tourContentState.tour.address,
            placeholder: "",
            required: true,
            laceholder: "",
            onChange: (e: React.ChangeEvent<HTMLInputElement>) =>
              tourContentState.setAnyField("address", e.target.value),
          }}
          idAndForHTML="address"
          labelText="Адрес проведения мероприятия"
        />
      </div>
      <div className={styles.title}>
        <span>Бронь</span>
        <DefaultReference>
          <span>Указывайте номер телефона для бронирования</span>
          <br />
          <span>Примеры допустимых форматов:</span>
          <ul>
            <li>7 (123) 456-78-90</li>
            <li>+7 (123) 456-78-90</li>
            <li>8 (123) 456-78-90</li>
            <li>+8 (123) 456-78-90</li>
            <li>123 456-78-90</li>
            <li>+123 456-78-90</li>
            <li>1234567890</li>
            <li>+1234567890</li>
            <li>123-456-78-90</li>
            <li>1234567890</li>
          </ul>
        </DefaultReference>
        <InputAndLabelTextBox
          props={{
            defaultValue: tourContentState.tour.blocks.filter((block) => block.type === "booking")[0].data
              .phone,
            placeholder: "",
            required: true,
            onChange: (e: React.ChangeEvent<HTMLInputElement>) => tourContentState.setBooking(e.target.value),
          }}
          idAndForHTML="phone"
          labelText="Номер телефона для бронирования"
        />
      </div>
      <div className={styles.buttons}>
        <SaveButton icon={<SaveOutlined />} onClick={() => onSave()}>
          Сохранить
        </SaveButton>
        <CancelButton onClick={() => tourContentState.action(null)}>Закрыть</CancelButton>
      </div>
    </>
  );
});
