import { CoversOrSubstrates } from "@/components/CoversAndSubstrates/CoversOrSubstrates";
import { DefaultReference } from "@/components/reference/DefaultReference/DefaultReference";
import { useBreadCrumbsSubStrate } from "@/hooks/BreadCrumbs/useBreadCrumbsSubstrate";
import { InstanceSubstrateOrCover, substratesStore } from "@/stores/CoversOrSubstratesStore";
import { observer } from "mobx-react-lite";
import { useEffect } from "react";

export const CollectionSubStrates = observer(() => {
  const breadCrumbs = useBreadCrumbsSubStrate();

  useEffect(() => {
    substratesStore.initInstances();
    breadCrumbs.setItemsPerPage = 4;
    breadCrumbs.setItems<InstanceSubstrateOrCover>(substratesStore.instances);
  }, [substratesStore.instances.length, breadCrumbs.setItems]);

  return (
    <CoversOrSubstrates instanceStore={substratesStore} breadCrumbs={breadCrumbs} header="Добавить подложку">
      <DefaultReference style={{ width: "100%" }} title="Внимательно прочтите данную информацию">
        <span style={{ fontSize: "12px" }}>
          Здесь находится общая коллекция доступных подложек, которые можно устанавливать как фон для
          продуктов в категориях.
        </span>
        <span style={{ fontSize: "12px" }}>
          Подложки отображаются на сайте, как фон для продуктав конкретной категории.
        </span>
        <span style={{ fontSize: "12px" }}>
          Для установки подложки на конкретные продукты определенной категории перейдите к списку категорий и
          нажмите "изменить" требуемую категорию, там и будет доступна для выбора данная коллекция, но так же
          можно будет загружать и свои подложки.
        </span>
        <span style={{ fontSize: "12px", color: "var(--global-warning-color)" }}>
          Загружаемые подложки должны иметь соотношение размера 1:1.
        </span>
        <span style={{ fontSize: "12px", color: "var(--global-warning-color)" }}>
          Лучше использовать изображения, размер которых не превышает 10MB, и которые имеют следующие
          расширения: SVG, PNG, WEBP, JPG.
        </span>
      </DefaultReference>
    </CoversOrSubstrates>
  );
});
