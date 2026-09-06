import { ReactNode } from "react";

export type TooltipProps = {
  /** already translated label */
  content: string;
  children: ReactNode;
  className?: string;
};
