import { useEffect, useRef } from "react";
import styles from "./BreadCrumbs.module.css";
import { observer } from "mobx-react-lite";
import { BreadCrumbsStorage } from "@/stores/BreadCrumbsStorage";

interface Props extends React.HTMLAttributes<HTMLButtonElement> {
  breadCrumbs: BreadCrumbsStorage;
  children: React.ReactNode;
}

export const ButtonPage = observer(({ breadCrumbs, children, ...props }: Props) => {
  const { currentPage, navigateToPage, setPosition, setSize, startAnim } = breadCrumbs;

  const button = useRef<HTMLButtonElement>(null);
  const pageNumber = String(children);
  const isActive = currentPage === pageNumber;

  const handleClick = () => {
    if (isActive || startAnim) return;

    if (button.current) {
      const { offsetLeft, offsetTop, offsetWidth, offsetHeight } = button.current;
      setPosition(offsetLeft, offsetTop);
      setSize(offsetWidth, offsetHeight);
    }

    navigateToPage(pageNumber);
  };

  useEffect(() => {
    if (!button.current || !isActive) return;

    const { offsetLeft, offsetTop, offsetWidth, offsetHeight } = button.current;
    setPosition(offsetLeft, offsetTop);
    setSize(offsetWidth, offsetHeight);
  }, [currentPage, isActive, button.current?.offsetLeft]);

  return (
    <button
      {...props}
      onClick={handleClick}
      ref={button}
      disabled={isActive || startAnim}
      className={`${styles.page} ${isActive ? styles.active : ""}`}
    >
      {children}
    </button>
  );
});
