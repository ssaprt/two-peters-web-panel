import { DefaultLoader } from "@/components/loaders/DefaultLoader/DefaultLoader";
import { IconSettings, IconStarFilled } from "@tabler/icons-react";
import { observer } from "mobx-react-lite";
import { ComponentType, Suspense, lazy } from "react";
import { TabsForPagesContent } from "../TabsForPagesContent/TabsForPagesContent";

const ReviewsContent = lazy(() =>
  import("./ReviewsContent/ReviewContent").then((module) => ({
    default: module.ReviewContent as ComponentType,
  })),
);

const OptionsReviewsContent = lazy(() =>
  import("./ReviewsContent/OptionsReviewContent").then((module) => ({
    default: module.OptionsReviewContent as ComponentType,
  })),
);

export const Reviews = observer(() => {
  return (
    <TabsForPagesContent
      tabs={{
        list: "Отзывы на модерацию",
        options: "Настройки",
      }}
      icons={{
        list: <IconStarFilled />,
        options: <IconSettings className="!fill-[var(--global-bg-color)]" />,
      }}
      path="reviews"
    >
      {{
        list: (
          <Suspense fallback={<DefaultLoader />}>
            <ReviewsContent />
          </Suspense>
        ),
        options: (
          <Suspense fallback={<DefaultLoader />}>
            <OptionsReviewsContent />
          </Suspense>
        ),
      }}
    </TabsForPagesContent>
  );
});
