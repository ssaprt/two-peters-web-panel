import { DefaultReference } from "@/components/reference/DefaultReference/DefaultReference";

export const TopReference = () => {
  return (
    <DefaultReference style={{ width: "calc(100% - 40px)", margin: "20px" }}>
      <span style={{ color: "var(--global-warning-color)" }}>ВНИМАНИЕ!!!</span>
      <span>
        Для соблюдения баланса внешнего вида добавляемых изображений, желателньо, чтобы они были размерной
        сетки 3 на 4 (3ш : 4в)
      </span>
      <span style={{ color: "var(--success-color" }}>Разрешены расширения изображений: WEBP, PNG, JPG</span>
    </DefaultReference>
  );
};
