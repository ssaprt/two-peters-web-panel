import { Award, Awards } from "@/stores/AwardsStore";
import styles from "../ProductContent/ProductsContent.module.css";
import { fairsStore } from "@/stores/FairsStore";
import { DefaultObserveImage } from "@/components/image/DefaultObserveImage/DefaultObserveImage";

interface AwardsMapProps {
  awards: Award[];
}

export const AwardsMap = ({ awards }: AwardsMapProps) => {
  return (
    <>
      {awards.length ? (
        <div className={styles.awardsContainer}>
          <span>Награды</span>
          <div className={styles.isAwardsComtainer}>
            {awards.map((award: Award, i: number) => {
              const fair = fairsStore.getFairFromId(award.fair_id);
              return (
                <div className={styles.awardImg} key={`award-${award.id}`}>
                  <DefaultObserveImage
                    data-tooltip={`${
                      fair?.title_article !== undefined
                        ? `Событие ${fair?.title_article}, награда №${i + 1}: `
                        : ""
                    } ${award.name}`}
                    src_image={
                      award.image_award
                        ? `${Awards.path}/${award.id}/${award.image_award}?v=${award.cashe || ""}`
                        : `${Awards.defaultImage}?v=${award.cashe || ""}`
                    }
                    alt={""}
                  />
                </div>
              );
            })}
          </div>
        </div>
      ) : null}
    </>
  );
};
