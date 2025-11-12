import type { SplitProps } from "./split.props";
import styles from "./split.module.css";
import { useEffect, useRef, useState } from "react";
import BlockArrowsIcon from "../../assets/BlockArrowsIcon";

export const Split = ({ left, right }: SplitProps) => {
  const [isDown, setIsDown] = useState<boolean>(false);
  const [lineX, setLineX] = useState<number>(0);
  const [widthLeft, setWidthLeft] = useState<number>(0);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleMove = (e: MouseEvent | TouchEvent) => {
      setLineX((x) => computeState(x, e));
      setWidthLeft((x) => computeState(x, e));
    };

    if (isDown) {
      window.addEventListener("mousemove", handleMove);
      window.addEventListener("touchmove", handleMove);
    }

    return () => {
      window.removeEventListener("mousemove", handleMove);
      window.removeEventListener("touchmove", handleMove);
    };
  }, [isDown]);

  useEffect(() => {
    if (!ref.current) return;

    const handleUp = () => {
      setIsDown(false);
    };

    setLineX(ref.current.clientWidth / 2);
    setWidthLeft(ref.current.clientWidth / 2);

    window.addEventListener("mouseup", handleUp);
    window.addEventListener("touchend", handleUp);

    return () => {
      window.removeEventListener("mouseup", handleUp);
      window.removeEventListener("touchend", handleUp);
    };
  }, []);

  const computeState = (x: number, e: MouseEvent | TouchEvent) => {
    if (!ref.current) return 0;

    let pos: number;

    if ("movementX" in e) {
      pos = x + e.movementX;
    } else {
      pos = e.touches[0].pageX - ref.current.offsetLeft;
    }

    if (pos >= 0 && pos <= ref.current.offsetWidth) {
      return pos;
    }
    return x;
  };

  const down = () => {
    setIsDown(true);
  };

  return (
    <div
      className={styles.right}
      ref={ref}
      style={{ backgroundImage: `url(${right})` }}
    >
      <div
        className={styles.left}
        style={{
          backgroundImage: `url(${left})`,
          clipPath: `polygon(0% 0%, ${widthLeft}px 0%, ${widthLeft}px 100%, 0% 100%)`,
        }}
      ></div>
      <div
        style={{ left: lineX }}
        className={styles.line}
        onMouseDown={down}
        onTouchStart={down}
      >
        <div className={styles.wrapperIcon}>
          <BlockArrowsIcon />
        </div>
      </div>
    </div>
  );
};
