import styles from "./AwardsList.module.css";
import { Award } from "@/stores/AwardsStore";
import { useEffect } from "react";
import { AwardProps, editAndAddProductStore } from "@/stores/EditAndAddProductStore";
import { useAward } from "@/hooks/Awards/useAward";
import { AwardArticle } from "./AwardArticle";

interface Props {
  award: AwardProps;
  newAward: boolean | undefined;
  deleteAward: (id: number) => void;
  forTransition: number;
  onAwardChange: (id: number, updatedAward: Partial<Award>) => void;
  onImageChange: (id: number, file: File | null) => void;
}

export const AwardComponent = ({
  award,
  newAward,
  deleteAward,
  forTransition,
  onAwardChange,
  onImageChange,
}: Props) => {
  const { preview, change, clear, file, refAward, startTransition, awardImg, startTransitionAndAnimation } =
    useAward(newAward, forTransition, award, styles);

  function handleDeleteAward() {
    if (!refAward.current) return;
    const el = refAward.current;
    if (!(el instanceof Element)) return;
    el.classList.add(styles.delete);
    //eslint-disable-next-line
    el.style.transition = "height .7s ease-in-out, background .7s ease-in-out";
    el.style.height = "0px";
  }

  //eslint-disable-next-line
  const transitionEnd = (e: any) => {
    const el = refAward.current;
    if (!(el instanceof Element)) return;
    if (!el.classList.contains(styles.delete)) return;

    if (e.propertyName === "background-color") {
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          editAndAddProductStore.deleteAward(award.award.id);
          deleteAward(award.award.id);
        });
      });
    }
  };

  useEffect(() => {
    if (file) {
      onImageChange(award.award.id, file);
    }
  }, [file]);

  const handleClear = () => {
    editAndAddProductStore.updateAwardImage(null, award.award.id);
    clear();
  };

  return (
    <div
      style={
        {
          transition: startTransition,
          height: "0px",
          "--animation_delay": startTransitionAndAnimation,
        } as React.CSSProperties
      }
      //eslint-disable-next-line
      onTransitionEnd={(e: any) => transitionEnd(e)}
      className={styles.scene}
      ref={refAward}
    >
      <AwardArticle
        award={award}
        handleDeleteAward={handleDeleteAward}
        preview={preview}
        change={change}
        onAwardChange={onAwardChange}
        awardImg={awardImg}
        handleClear={handleClear}
      />
    </div>
  );
};
