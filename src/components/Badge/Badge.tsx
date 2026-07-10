import {
  forwardRef,
  type ComponentPropsWithoutRef,
  type ReactNode,
} from "react";
import styles from "./style.module.scss";
import type { Color } from "../../types/Color";
import type { Size } from "../../types/Size";

type BadgeSize = Extract<Size, "lg" | "md" | "sm">;

export type BadgeProps = Omit<
  ComponentPropsWithoutRef<"span">,
  "children" | "color"
> & {
  content?: string;
  color?: Color;
  size?: BadgeSize;
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
};

const Badge = forwardRef<HTMLSpanElement, BadgeProps>(function Badge(
  {
    content = "Текст",
    color = "primary",
    size = "md",
    leftIcon,
    rightIcon,
    style,
  },
  ref,
) {
  const badgeClassName = [styles.badge, styles[color], styles[size]]
    .filter(Boolean)
    .join(" ");

  console.log(badgeClassName);

  return (
    <span
      ref={ref}
      className={badgeClassName}
      style={{ ...style }}
      aria-label={content || "Badge"}
    >
      {leftIcon != null && (
        <span className={styles.icon} aria-hidden="true">
          {leftIcon}
        </span>
      )}
      <span className={styles.content}>{content}</span>
      {rightIcon != null && (
        <span className={styles.icon} aria-hidden="true">
          {rightIcon}
        </span>
      )}
    </span>
  );
});

export default Badge;
