import { useEffect, useRef } from "react";
import { useImagePreview } from "../useImagePreview";
import { AwardProps } from "@/stores/EditAndAddProductStore";
import { Awards } from "@/stores/AwardsStore";
//eslint-disable-next-line
export const useAward = (newAward = false, forTransition = 0, award: AwardProps, styles: any) => {
  const { preview, change, clear, file } = useImagePreview();
  const refAward = useRef<HTMLDivElement>(null);

  const startTransitionAndAnimation = newAward ? "0s" : `${forTransition * 0.1}s`;
  const startTransition = `opacity .7s ease-in-out ${startTransitionAndAnimation}, margin .7s ease-in-out ${startTransitionAndAnimation}, height .7s ease-in-out ${startTransitionAndAnimation}, background .7s ease-in-out ${startTransitionAndAnimation}`;

  const awardImg = preview
    ? preview
    : award.award.image_award
      ? `${Awards.path}/${award.award.id}/${award.award.image_award}?v=${award.award.cashe || ""}`
      : Awards.defaultImage;

  useEffect(() => {
    if (refAward.current && !refAward.current.classList.contains(styles.delete)) {
      requestAnimationFrame(() => {
        refAward.current!.style.height = "240px";
        refAward.current!.style.transition = startTransition;
      });
    }
  }, [refAward]);

  return {
    preview,
    change,
    clear,
    file,
    refAward,
    startTransition,
    awardImg,
    startTransitionAndAnimation,
  };
};
