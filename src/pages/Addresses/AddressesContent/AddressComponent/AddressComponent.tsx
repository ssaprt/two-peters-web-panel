import { observer } from "mobx-react-lite";
import styles from "./AddressComponent.module.css";
import { addressesStore, AddressTypes } from "@/stores/AddressesStore";
import { Image } from "./Image";
import { TematicalColorButton } from "@/components/button/TematicalColorButton/TematicalColorButton";
import EditIcon from "@/assets/icons/common/edit.svg?react";
import { DefaultSwitch } from "@/components/switch/DefaultSwitch/DefaultSwitch";
import IconTrash from "@/assets/icons/common/trash.svg?react";
import IconCalendar from "@/assets/icons/common/calendar.svg?react";
import { formatScheduleText } from "@/utils/Addresses/addressComponentHelper";
import { toJS } from "mobx";
import { addressesContentState } from "@/stores/ComponentsState/AddressesContentState";
import { useEffect, useState } from "react";
import { Bunner } from "./Bunner";
import { addNotification } from "@/utils/addNotification";
import IconFairs from "@/assets/icons/common/fairs.svg?react";

interface AddressComponentProps {
  address: AddressTypes;
}

export const AddressComponent = observer(({ address }: AddressComponentProps) => {
  const [isSwitch, setIsSwitch] = useState(false);

  useEffect(() => {
    setIsSwitch(false);
    if (isSwitch)
      addNotification({
        message: `Адрес ${address.city}, ${address.address} теперь ${address.active === 1 ? "активен" : "неактивен"}`,
        type: "success",
      });
  }, [address.active]);

  return (
    <div className={styles.container}>
      <div className={styles.top}>
        <div className={styles.left}>
          <IconCalendar data-tooltip={`График работы: \n${formatScheduleText(address.days)}`} />
          {address.fairs_ids.length > 0 && (
            <div
              onClick={() => {
                addressesContentState.helper("show_fairs");
                addressesContentState.setCurrentAddress(address);
              }}
              className={styles.iconFairs}
              data-tooltip={`Связанные события\nНажмите, чтобы посмотреть`}
            >
              <IconFairs />
            </div>
          )}
        </div>
        <div className={styles.center}>
          <div className={styles.switch} data-tooltip="Видят ли посетители сайта этот адрес">
            <span>Отображение:</span>
            <DefaultSwitch
              disabled={!addressesContentState.PERMISSIONS_ADDRESSES["edit"]}
              switchTriggerValue={address.active === 1}
              returnValueFn={() => {
                addressesStore.toggleActiveAddress(address.id!);
                setIsSwitch(true);
              }}
              loading={isSwitch}
            />
          </div>
          {address.timezone.length > 0 && <Bunner days={address.days} timezone={address.timezone} />}
        </div>
        <div className={styles.right}>
          <TematicalColorButton
            disabled={!addressesContentState.PERMISSIONS_ADDRESSES["edit"]}
            data-tooltip="Редактировать"
            onClick={() => {
              addressesContentState.helper("edit");
              addressesContentState.setCurrentAddress(address);
            }}
            icon={<EditIcon />}
          ></TematicalColorButton>
          <TematicalColorButton
            disabled={!addressesContentState.PERMISSIONS_ADDRESSES["delete"]}
            data-tooltip="Удалить"
            onClick={() => {
              addressesContentState.helper("delete");
              addressesContentState.setCurrentAddress(toJS(address));
            }}
            icon={<IconTrash />}
          ></TematicalColorButton>
        </div>
      </div>

      <Image address={address} />

      <div className={styles.bottom}>
        <span className={styles.address}>{address.city + ", " + address.address}</span>
      </div>
    </div>
  );
});
