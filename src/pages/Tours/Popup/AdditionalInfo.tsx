import { observer } from "mobx-react-lite";
import styles from "./Popup.module.css";
import { useFirstMounted } from "@/hooks/Utils/useFirstMounted";
import { tourContentState } from "@/stores/ComponentsState/ToursContentState";
import { InputAndLabelTextBox } from "@/components/input/InputAndLabelTextBox/InputAndLabelTextBox";
import { NotFound } from "@/components/emptyPlaceholders/NotFound/NotFound";
import ParametrIcon from "@/assets/icons/tours/item.svg?react";
import { CancelButton } from "@/components/button/SaveEditCancel/CancelButton";
import { SaveButton } from "@/components/button/SaveEditCancel/SaveButton";
import { AdditionalParametrs } from "./AdditionalParametrs";
import { useEffect, useRef } from "react";
import PlusIcon from "@/assets/icons/common/plus.svg?react";
import { TitleSectionTour } from "@/components/overlays/Tours/TitleSectionTour/TitleSectionTour";
import { OverlayBoxTour } from "@/components/overlays/Tours/OverlayBoxTour/OverlayBoxTour";
import { OverlayScrollTour } from "@/components/overlays/Tours/OverlayScrollTour/OverlayScrollTour";
import { ScrollBoxTour } from "@/components/overlays/Tours/ScrollBoxTour/ScrollBoxTour";

interface AdditionalInfoProps {
  mounted: boolean;
}

export const AdditionalInfo = observer(({ mounted }: AdditionalInfoProps) => {
  const refItem = useRef<HTMLDivElement>(null);
  const isMounted = useFirstMounted();
  const mountedAndMounted = !isMounted && mounted;
  const additional = tourContentState.additionalBlock;

  useEffect(() => {
    if (mountedAndMounted) {
      (refItem.current as HTMLElement).classList.add(styles.isShow);
    }
  }, [mountedAndMounted]);

  const endAnim = (e: React.AnimationEvent) => {
    if (e.animationName.includes("forDelete")) {
      if (additional?.id) {
        tourContentState.deleteAdditional(additional.id);
      }
    }

    if (e.animationName.includes("shows")) {
      requestAnimationFrame(() => {
        (refItem.current as HTMLElement).scrollIntoView({ behavior: "smooth", block: "end" });
        (refItem.current as HTMLElement).style.maxHeight = "auto";
      });
    }
  };

  return (
    <OverlayBoxTour style={{ minWidth: "300px" }}>
      <TitleSectionTour>
        <span>Дополнительная информация</span>
        {!additional && (
          <SaveButton icon={<PlusIcon />} onClick={() => tourContentState.addAdditional()}>
            Добавить
          </SaveButton>
        )}
      </TitleSectionTour>
      <OverlayScrollTour>
        <ScrollBoxTour>
          {additional ? (
            <div className={styles.item} ref={refItem} onAnimationEnd={endAnim}>
              <CancelButton onClick={() => refItem.current?.classList.add(styles.del)}>
                Удалить доп. инфо.
              </CancelButton>

              <div className={styles.title}>
                <span>Заголовок доп. информации</span>
                <InputAndLabelTextBox
                  props={{
                    placeholder: "",
                    value: additional.data.title,
                    required: true,
                    onChange: (e: React.ChangeEvent<HTMLInputElement>) =>
                      tourContentState.setBlockField(additional.id, "title", e.target.value),
                  }}
                  idAndForHTML="title"
                  labelText="Пример: В программу можно добавить:"
                />

                {additional.data.items.map((item) => (
                  <AdditionalParametrs key={item.id} mounted={mounted} parametr={item} />
                ))}
                <div className={styles.last}>
                  <SaveButton icon={<PlusIcon />} onClick={() => tourContentState.addParametrAdditional()}>
                    Добавить параметр
                  </SaveButton>
                </div>
              </div>
            </div>
          ) : (
            <NotFound title="Нет доп. инфо" icon={<ParametrIcon />} />
          )}
        </ScrollBoxTour>
      </OverlayScrollTour>
    </OverlayBoxTour>
  );
});
