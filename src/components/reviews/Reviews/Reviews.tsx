import { reviewsStore } from "@/stores/ReviewsStore";

import { useGetReviewsTreeQuery } from "@/stores/redux/api/reviewsApi";
import { Review } from "@/types/Reviews";
import { observer } from "mobx-react-lite";
import { ReviewRate } from "./Rate/ReviewRate";

type ReviewsProps = {
  entity_id: number;
  entity_type: "product" | "address" | "tour" | "fair";
  mini?: boolean;
  name?: string;
};

export const Reviews = observer(({ entity_id, entity_type, mini = false, name }: ReviewsProps) => {
  const { data } = useGetReviewsTreeQuery(
    { entityType: entity_type, entityId: entity_id },
    {
      pollingInterval: 60000,
    },
  );
  const reviews: Review[] = data?.reviews ?? [];

  if (!reviews) return;

  const ratings = reviews.map((review) => review.rating as number);

  const result = ratings.length ? (ratings.reduce((a, b) => a + b, 0) / ratings.length).toFixed(1) : "0.0";

  return (
    <>
      <div
        className="cursor-pointer"
        onClick={() => {
          reviewsStore.setEntity(entity_id, entity_type, name);
          reviewsStore.modal.isOpen();
        }}
      >
        <ReviewRate
          mini={mini}
          value={Number(result)}
          title={
            !mini
              ? ratings.length
                ? `Отзывы (${ratings.length}) `
                : "Отзывов пока нет"
              : ratings.length!.toString()
          }
        />
      </div>
    </>
  );
});
