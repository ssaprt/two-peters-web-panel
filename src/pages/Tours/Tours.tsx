import { DefaultLoader } from "@/components/loaders/DefaultLoader/DefaultLoader";
import { TabsForPagesContent } from "../TabsForPagesContent/TabsForPagesContent";
import { Content } from "./Content/Content";
import { Suspense } from "react";
import ToursIcon from "@/assets/icons/common/tours.svg?react";
import HomeIcon from "@/assets/icons/common/home.svg?react";
import ArrowIcon from "@/assets/icons/common/arrow-breadcrumbs.svg?react";
import { ContentTourGeneralPage } from "./ContentTourGeneralPage/ContentTourGeneralPage";

export const Tours = () => {
  return (
    <TabsForPagesContent
      tabs={{
        list: "Список туров",
        tour_on_general_page: "Тур на главной странице",
      }}
      icons={{
        list: <ToursIcon />,
        tour_on_general_page: (
          <>
            <ToursIcon />
            <ArrowIcon />
            <HomeIcon />
          </>
        ),
      }}
      path="tours"
    >
      {{
        list: (
          <Suspense fallback={<DefaultLoader />}>
            <Content />
          </Suspense>
        ),
        tour_on_general_page: (
          <Suspense fallback={<DefaultLoader />}>
            <ContentTourGeneralPage />
          </Suspense>
        ),
      }}
    </TabsForPagesContent>
  );
};
