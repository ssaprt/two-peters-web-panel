import styles from "./BreadCrumbs.module.css";
import { ButtonPage } from "./ButtonPage";
import { observer } from "mobx-react-lite";
import { useRef } from "react";
import ArrowBreadCrumbsIcon from "@/assets/icons/common/arrow-breadcrumbs.svg?react";
import { BreadCrumbsStorage } from "@/stores/BreadCrumbsStorage";

interface Props extends React.HTMLAttributes<HTMLDivElement> {
  breadCrumbs: BreadCrumbsStorage;
}

export const BreadCrumbs = observer(({ breadCrumbs, ...props }: Props) => {
  const {
    getTotalPages,
    currentPageNumber,
    positionTrack,
    sizeTrack,
    setStartAnimation,
    startAnim,
    positionShadow,
    differentPageForAnim,
    hasPrevPage,
    hasNextPage,
    navigateToPage,
  } = breadCrumbs;

  const trackRef = useRef<HTMLDivElement>(null);

  if (getTotalPages < 2) return null;

  function endAnimation(e: React.AnimationEvent) {
    if (e.animationName.includes("next")) {
      setStartAnimation(false);
    }
  }

  const styleShadow = `${positionShadow === "to_left" ? "5px" : "-5px"}`;

  const handlePrevPage = () => {
    if (hasPrevPage && !startAnim) {
      navigateToPage(String(currentPageNumber - 1));
    }
  };

  const handleNextPage = () => {
    if (hasNextPage && !startAnim) {
      navigateToPage(String(currentPageNumber + 1));
    }
  };

  const getPagesWithEllipsis = () => {
    const total = getTotalPages;
    const current = currentPageNumber;
    const pages: (number | "...")[] = [];

    if (total <= 10) {
      for (let i = 1; i <= total; i++) {
        pages.push(i);
      }
      return pages;
    }

    pages.push(1);

    if (current > 4) {
      pages.push("...");
    }

    let start = Math.max(2, current - 2);
    let end = Math.min(total - 1, current + 2);

    if (current <= 4) {
      start = 2;
      end = Math.min(6, total - 1);
    }

    if (current >= total - 3) {
      start = Math.max(2, total - 5);
      end = total - 1;
    }

    for (let i = start; i <= end; i++) {
      pages.push(i);
    }

    if (current < total - 3) {
      pages.push("...");
    }

    if (total > 1) {
      pages.push(total);
    }

    return pages;
  };

  return (
    <div
      className={styles.BreadCrumbs}
      {...props}
      style={
        {
          pointerEvents: startAnim ? "none" : "auto",
          "--shadow": styleShadow,
          "--time_animation": differentPageForAnim,
        } as React.CSSProperties
      }
    >
      <div
        className={`${styles.breadCrumbsArrow} ${styles.back} ${hasPrevPage ? "" : styles.disabled} ${
          startAnim ? styles.arrowPulse : ""
        }`}
        onClick={handlePrevPage}
      >
        <ArrowBreadCrumbsIcon />
      </div>

      <div className={styles.breadCrumbsPuzzles}>
        {getPagesWithEllipsis().map((page, index) =>
          page === "..." ? (
            <span key={`ellipsis-${index}`} className={styles.ellipsis}>
              ...
            </span>
          ) : (
            <ButtonPage breadCrumbs={breadCrumbs} key={page}>
              {page}
            </ButtonPage>
          )
        )}

        <div
          ref={trackRef}
          onAnimationEnd={endAnimation}
          className={`${styles.track} ${startAnim ? styles.next : ""}`}
          style={{
            ...positionTrack,
            ...sizeTrack,
            display: Object.keys(positionTrack).length ? "block" : "none",
          }}
        ></div>
      </div>

      <div
        className={`${styles.breadCrumbsArrow} ${styles.forward} ${hasNextPage ? "" : styles.disabled} ${
          startAnim ? styles.arrowPulse : ""
        }`}
        onClick={handleNextPage}
      >
        <ArrowBreadCrumbsIcon />
      </div>
    </div>
  );
});
