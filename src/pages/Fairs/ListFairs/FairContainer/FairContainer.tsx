import EditIcon from "@/assets/icons/common/edit.svg?react";
import { Fair, fairsStore } from "@/stores/FairsStore";
import { observer } from "mobx-react-lite";
import styles from "./FairContainer.module.css";

import DeleteIcon from "@/assets/icons/common/trash.svg?react";
import { CancelButton } from "@/components/button/SaveEditCancel/CancelButton";
import { TematicalColorButton } from "@/components/button/TematicalColorButton/TematicalColorButton";
import { Reviews } from "@/components/reviews/Reviews/Reviews";
import { DefaultSwitch } from "@/components/switch/DefaultSwitch/DefaultSwitch";
import { fairsContentState } from "@/stores/ComponentsState/FairsContentState";
import { formFairStore } from "@/stores/FormFair";
import { addNotification } from "@/utils/addNotification";
import { useEffect, useState } from "react";
import { Center } from "./Center";
import { Left } from "./Left";

interface Props {
  fair: Fair;
}

export const FairContainer = observer(({ fair }: Props) => {
  const [isSwitch, setIsSwitch] = useState(false);

  useEffect(() => {
    setIsSwitch(false);
    if (isSwitch) {
      const mess = (
        <div className={styles.message}>
          <span>Событие</span>
          <b>{fair.title_article}</b>
          <span> успешно </span>
          <b>
            {fair.active ? "открыто " : "закрыто "}
            <span>для просмотра</span>
          </b>
        </div>
      );
      addNotification({
        message: mess,
        type: "success",
      });
    }
  }, [fair.active]);

  return (
    <div className={styles.container}>
      <Left fair={fair} />
      <Reviews mini entity_id={Number(fair.id)} entity_type="fair" name={fair.title_article} />
      <Center fair={fair} />
      <div className={styles.right}>
        <div className={styles.active}>
          <span>Видимость на сайте</span>
          <DefaultSwitch
            disabled={!fairsContentState.PERMISSIONS_FAIRS["edit"]}
            loading={isSwitch}
            switchTriggerValue={fair.active === 1}
            returnValueFn={() => {
              fairsStore.triggerActiveFair(fair.id);
              setIsSwitch(true);
            }}
          />
        </div>
        <TematicalColorButton
          disabled={!fairsContentState.PERMISSIONS_FAIRS["edit"]}
          icon={<EditIcon />}
          onClick={() => {
            fairsContentState.setAction("edit");
            fairsContentState.helper();
            formFairStore.setAnyField({
              id: fair.id,
              title_article: fair.title_article,
              date_start: fair.date_start,
              date_end: fair.date_end,
              active: fair.active,
              img: fair.img_article,
              address: fair.address,
              price: fair.price,
              tags: fair.content,
              new_fair: false,
            });
          }}
        >
          Редактировать
        </TematicalColorButton>
        <CancelButton
          disabled={!fairsContentState.PERMISSIONS_FAIRS["delete"]}
          icon={<DeleteIcon />}
          onClick={() => {
            fairsContentState.setAction("delete");
            fairsContentState.helper();
            formFairStore.setAnyField({ id: fair.id });
          }}
        >
          Удалить
        </CancelButton>
      </div>
    </div>
  );
});
