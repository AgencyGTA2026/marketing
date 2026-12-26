import type { ComponentProps } from "react";
import styles from "./home.module.css";

export function StudioDialog({
  closeLabel,
  children,
  ...props
}: ComponentProps<"dialog"> & { closeLabel: string }) {
  return (
    <dialog
      {...props}
      onClick={(event) => {
        const dialog = event.currentTarget;
        if (event.target !== dialog) return;
        const rect = dialog.getBoundingClientRect();
        if (
          event.clientX < rect.left ||
          event.clientX > rect.right ||
          event.clientY < rect.top ||
          event.clientY > rect.bottom
        )
          dialog.close();
      }}
    >
      <button
        className={styles.close}
        aria-label={closeLabel}
        onClick={(event) => event.currentTarget.closest("dialog")?.close()}
      >
        ×
      </button>
      {children}
    </dialog>
  );
}
