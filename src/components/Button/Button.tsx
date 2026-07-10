import {
  forwardRef,
  type ComponentPropsWithoutRef,
  type ReactNode,
} from "react";
import styles from "./style.module.scss";
import type { ButtonType } from "../../types/ButtonType";
import type { Size } from "../../types/Size";

type ButtonSize = Extract<Size, "md" | "sm" | "xs">;

export type ButtonProps = Omit<
  ComponentPropsWithoutRef<"button">,
  "children" | "color"
> & {
  content?: string;
  buttonType?: ButtonType;
  size?: ButtonSize;
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
  loader?: ReactNode;
  isLoading?: boolean;
};

const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  {
    content,
    buttonType = "default",
    size = "md",
    leftIcon,
    rightIcon,
    loader,
    isLoading,
    style,
  },
  ref,
) {
  const buttonClassName = [styles.button, styles[buttonType], styles[size]]
    .filter(Boolean)
    .join(" ");

  return (
    <button
      ref={ref}
      style={{ ...style }}
      className={buttonClassName}
      aria-label={content || "Button"}
    >
      <div>
        {leftIcon != null && (
          <span className={styles.icon} aria-hidden="true">
            {leftIcon}
          </span>
        )}
        {isLoading ? (loader != null ? loader : "Loading...") : content}
        {rightIcon != null && (
          <span className={styles.icon} aria-hidden="true">
            {rightIcon}
          </span>
        )}
      </div>
    </button>
  );
});

export default Button;
