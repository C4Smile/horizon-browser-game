import { ReactNode } from "react";
import { DialogSubmitHandler } from "@sito/ui";

export type DialogControlProps = {
  open: boolean;
  handleOpen: () => void;
  onClose: () => void;
};

export type FormDialogProps = {
  dialogProps: DialogControlProps;
  onSubmit: DialogSubmitHandler;
  title?: string;
  children: ReactNode;
};
