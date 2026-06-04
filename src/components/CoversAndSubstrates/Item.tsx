import { DefaultObserveImage } from "@/components/image/DefaultObserveImage/DefaultObserveImage";
import styles from "./CoversOrSubstrates.module.css";
import { CancelButton } from "@/components/button/SaveEditCancel/CancelButton";
import CrossIcon from "@/assets/icons/common/delete.svg?react";
import { useEffect, useRef } from "react";
import { InstanceSubstrateOrCover } from "@/stores/CoversOrSubstratesStore";

interface Props {
  instance: InstanceSubstrateOrCover;
  handleDelete: (filename: string) => void;
  canDelete: boolean | undefined;
  exampleProductPath?: string;
}

export function Item({ instance, handleDelete, canDelete, exampleProductPath }: Props) {
  const refInstance = useRef<HTMLDivElement>(null);

  useEffect(() => {
    console.log(canDelete);
    if (canDelete !== undefined && !canDelete) {
      const instance = refInstance.current;
      if (!instance || !(instance instanceof HTMLDivElement)) return;
      instance.classList.remove(styles.delete);
    }
  }, [canDelete]);

  const handleDeleteInstance = () => {
    const instance = refInstance.current;
    if (!instance || !(instance instanceof HTMLDivElement)) return;
    instance.classList.add(styles.delete);
  };

  const endAnimation = (e: React.AnimationEvent) => {
    if (e.animationName.includes("delete")) {
      handleDelete(instance.filename);
    }
  };

  return (
    <div onAnimationEnd={endAnimation} ref={refInstance} className={styles.instance}>
      <CancelButton
        style={{ padding: "6px" }}
        icon={<CrossIcon />}
        onClick={handleDeleteInstance}
      ></CancelButton>
      {exampleProductPath && (
        <section className={styles.sectionDefaultProduct}>
          <DefaultObserveImage src_image={exampleProductPath || ""} />
        </section>
      )}
      <DefaultObserveImage src_image={`${instance.path}/${instance.filename}`} alt="" />
    </div>
  );
}
