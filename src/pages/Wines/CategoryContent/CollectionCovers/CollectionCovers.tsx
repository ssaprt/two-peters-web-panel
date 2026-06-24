import { CoversOrSubstrates } from "@/components/CoversAndSubstrates/CoversOrSubstrates";
import { DefaultReference } from "@/components/reference/DefaultReference/DefaultReference";
import { useBreadCrumbsCovers } from "@/hooks/BreadCrumbs/useBreadCrumbsCovers";
import { InstanceSubstrateOrCover, coversStore } from "@/stores/CoversOrSubstratesStore";
import { observer } from "mobx-react-lite";
import { useEffect } from "react";

export const CollectionCovers = observer(() => {
  const breadCrumbs = useBreadCrumbsCovers();
  useEffect(() => {
    coversStore.initInstances();
    breadCrumbs.setItemsPerPage = 4;
    breadCrumbs.setItems<InstanceSubstrateOrCover>(coversStore.instances);
  }, [coversStore.instances.length, breadCrumbs.setItems]);

  return (
    <CoversOrSubstrates header="Добавить обложку" instanceStore={coversStore} breadCrumbs={breadCrumbs}>
      <DefaultReference style={{ width: "100%" }} title="Внимательно прочтите данную информацию">
        <span style={{ fontSize: "12px" }}>
          Здесь находится общая коллекция доступных обложек, которые можно устанавливать категориям.
        </span>
        <span style={{ fontSize: "12px" }}>Обложки отображаются на сайте в разделе "винная коллекция".</span>
        <span style={{ fontSize: "12px" }}>
          Для установки обложки на конкретные категории перейдите к списку категорий и нажмите "изменить"
          требуемую категорию.
        </span>
        <span style={{ fontSize: "12px", color: "var(--global-warning-color)" }}>
          Загружаемые обложки должны иметь соотношение размера 1:1, а так же рекомендован, но не обязателен -
          прозрачный фон.
        </span>
        <span style={{ fontSize: "12px", color: "var(--global-warning-color)" }}>
          Лучше использовать изображения, размер которых не превышает 10MB, и которые имеют следующие
          расширения: SVG, PNG, WEBP, JPG.
        </span>
      </DefaultReference>
    </CoversOrSubstrates>
  );
});
