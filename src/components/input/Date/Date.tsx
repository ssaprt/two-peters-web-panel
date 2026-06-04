import { ConfigProvider, DatePicker, TimePicker, Space } from "antd";
import dayjs from "dayjs";
import updateLocale from "dayjs/plugin/updateLocale";
import locale from "antd/es/locale/ru_RU";
import styles from "./Date.module.css";
import { CalendarOutlined, FieldTimeOutlined } from "@ant-design/icons";
import { useState } from "react";

dayjs.extend(updateLocale);
dayjs.updateLocale("ru-RU", {
  weekStart: 0,
});

interface DateProps {
  //eslint-disable-next-line
  onChange?: (e: any) => void;
  date?: string;
  type?: "date" | "time";
}

export const Date = ({ date, onChange, type = "date" }: DateProps) => {
  const [isHovered, setIsHovered] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  const commonProps = {
    className: `${styles.datePicker} ${isOpen ? styles.open : ""}`,
    onMouseEnter: () => setIsHovered(true),
    onMouseLeave: () => setIsHovered(false),
    onOpenChange: (open: boolean) => setIsOpen(open),
  };

  const icon = () => {
    if (type === "date") {
      return (
        <CalendarOutlined
          className={styles.calendarIcon}
          style={{
            color: isHovered ? styles.iconHoverColor : styles.iconColor,
          }}
        />
      );
    } else if (type === "time") {
      return (
        <FieldTimeOutlined
          className={styles.calendarIcon}
          style={{
            color: isHovered ? styles.iconHoverColor : styles.iconColor,
          }}
        />
      );
    }
  };

  return (
    <ConfigProvider locale={locale}>
      <Space vertical>
        {type === "date" ? (
          <DatePicker
            {...commonProps}
            classNames={{ popup: styles.customPopup }}
            suffixIcon={icon()}
            defaultValue={date ? dayjs(date) : undefined}
            format="DD.MM.YYYY"
            onChange={(value) => {
              if (!value) return onChange?.("");
              onChange?.(value.format("YYYY-MM-DD"));
            }}
          />
        ) : (
          <TimePicker
            {...commonProps}
            classNames={{ popup: styles.customPopup }}
            suffixIcon={icon()}
            defaultValue={date ? dayjs(date, "HH:mm") : undefined}
            format="HH:mm"
            onChange={(value) => {
              if (!value) return onChange?.("");
              onChange?.(value.format("HH:mm"));
            }}
          />
        )}
      </Space>
    </ConfigProvider>
  );
};
