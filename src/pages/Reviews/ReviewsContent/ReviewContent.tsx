import { BreadCrumbs } from "@/components/breadcrumbs/BreadCrumbs";
import { CancelButton } from "@/components/button/SaveEditCancel/CancelButton";
import { TematicalColorButton } from "@/components/button/TematicalColorButton/TematicalColorButton";
import { NotFound } from "@/components/emptyPlaceholders/NotFound/NotFound";
import { PagesBody } from "@/components/overlays/OverlayPages/PagesBody";
import { PagesBox } from "@/components/overlays/OverlayPages/PagesBox";
import { PagesHeader } from "@/components/overlays/OverlayPages/PagesHeader";
import { ReviewItem } from "@/components/reviews/Reviews/ReviewItem";
import { useReviewsContent } from "@/hooks/Addresses/useReviewsContent";
import {
  useApproveAllMutation,
  useApproveReviewMutation,
  useRejectAllMutation,
  useRejectReviewMutation,
} from "@/stores/redux/api/reviewsApi";
import { useAppSelector } from "@/stores/redux/hooks";
import { selectForModeration } from "@/stores/redux/reviewsSelectors";
import { Review } from "@/types/Reviews";
import { IconCancel, IconCheck, IconLoader, IconMessage, IconStar } from "@tabler/icons-react";
import clsx from "clsx";
import { observer } from "mobx-react-lite";

import { reviewsStore } from "@/stores/ReviewsStore";
import { useState } from "react";
import styles from "./ReviewContent.module.css";

export const ReviewContent = observer(() => {
  const forModeration: Review[] = useAppSelector(selectForModeration);
  const breadCrumbs = useReviewsContent(forModeration);
  const [approveAll, { isLoading: isLoadingApprove }] = useApproveAllMutation();
  const [rejectAll, { isLoading: isLoadingReject }] = useRejectAllMutation();
  const [approve, { isLoading: isLoadingOnce }] = useApproveReviewMutation();
  const [reject, { isLoading: isLoadingOnceReject }] = useRejectReviewMutation();

  const [loadId, setLoadId] = useState(0);

  const loading = isLoadingApprove || isLoadingReject || isLoadingOnceReject || isLoadingOnce;

  const handleReply = (id: number, visitorName: string, entity_id: number) => {
    console.log(id);
    reviewsStore.setReply(id, true, visitorName);
    reviewsStore.setEntity(entity_id, "reply");
    reviewsStore.modal.isOpen();
  };

  return (
    <PagesBox>
      <PagesHeader>
        <div className="flex flex-row justify-between items-center w-full px-2">
          <span className="nth-font-4 text-[14px] text-[var(--global-default-color-text)]">
            Новые отзывы на модерацию ({forModeration.length})
          </span>

          <div className={clsx("flex flex-row gap-[2px] items-center", styles.buttons)}>
            <TematicalColorButton
              disabled={forModeration.length === 0 || loading}
              onClick={() => {
                approveAll();
                setLoadId(0);
              }}
              icon={<IconCheck className="!fill-none w-4 h-4" />}
            >
              Одобрить всё
            </TematicalColorButton>
            |
            <TematicalColorButton
              disabled={forModeration.length === 0 || loading}
              onClick={() => {
                rejectAll();
                setLoadId(0);
              }}
              icon={<IconCancel className="!fill-none  w-4 h-4" />}
            >
              Отклонить всё
            </TematicalColorButton>
          </div>
        </div>
      </PagesHeader>
      <PagesBody>
        {loading && loadId === 0 && (
          <div
            className={`absolute items-center justify-center top-0 left-0 w-full h-full bg-black/80 backdrop-blur-[2px] !z-11 hidden ${loading && `!flex`}`}
          >
            <IconLoader className="animate-spin w-[100px] h-[100px] [stroke:var(--global-color-link)]" />
          </div>
        )}
        <BreadCrumbs breadCrumbs={breadCrumbs} />
        {breadCrumbs.currentItems.length ? (
          breadCrumbs.currentItems.map((review) => (
            <div
              className="p-2 rounded-[6px] m-2 !bg-white/5 relative flex flex-row items-start justify-between"
              key={review.id}
            >
              {loading && loadId === review.id && (
                <div
                  className={`absolute items-center justify-center top-0 left-0 w-full h-full bg-black/80 backdrop-blur-[2px] !z-11 hidden ${loading && `!flex`}`}
                >
                  <IconLoader className="animate-spin w-[100px] h-[100px] [stroke:var(--global-color-link)]" />
                </div>
              )}
              <div className="flex flex-col items-start gap-2">
                <div className="flex flex-row gap-[3px] items-center px-2 py-[4px] rounded-[12px] bg-[var(--global-bg-color)]">
                  <span className="nth-font-4 text-[12px] text-[var(--global-default-color-text)]">
                    Отзыв на:
                  </span>
                  <h3 className="nth-font-4 text-[10px] px-2 py-[2px] rounded-[12px] bg-[var(--global-wine-color)]">
                    {review.entity_type_label}
                  </h3>
                  <h4 className="nth-font-4 text-[12px] text-[var(--global-default-color-text)]">
                    {review.entity_name}
                  </h4>
                </div>
                <ReviewItem reply={false} review={review} />
              </div>
              <div className={clsx("flex flex-row gap-[2px] items-center", styles.buttons)}>
                <TematicalColorButton
                  onClick={() => {
                    approve(Number(review.id));
                    setLoadId(review.id);
                  }}
                  icon={<IconCheck className="!fill-none w-4 h-4" />}
                >
                  Одобрить
                </TematicalColorButton>
                <TematicalColorButton
                  onClick={() => {
                    handleReply(review.id, review.visitor_name, review.entity_id);
                  }}
                  icon={
                    <>
                      <IconCheck className="!fill-none w-4 h-4" />
                      <IconMessage className="!fill-none w-4 h-4" />
                    </>
                  }
                >
                  Одобрить и ответить
                </TematicalColorButton>
                <CancelButton
                  onClick={() => {
                    reject(Number(review.id));
                    setLoadId(review.id);
                  }}
                  icon={<IconCancel className="!fill-none !stroke-black w-4 h-4" />}
                >
                  <span className="text-black">Отклонить</span>
                </CancelButton>
              </div>
            </div>
          ))
        ) : (
          <NotFound title="Нет отзывов на модерацию" icon={<IconStar className="!w-[160px] !h-[160px]" />} />
        )}
        <BreadCrumbs breadCrumbs={breadCrumbs} />
      </PagesBody>
    </PagesBox>
  );
});
