import { useCallback, useEffect } from "react";
import { DefaultValues, FieldValues, useForm } from "react-hook-form";
import { useDialog } from "@sito/ui";

// types
import { UseFormDialogProps, UseFormDialogResult } from "./types";

/**
 * @param props hook props
 * @returns hook to control form
 */
export const useFormDialog = <TValues extends FieldValues>(
  props: UseFormDialogProps<TValues>,
): UseFormDialogResult<TValues> => {
  const { initial, submit } = props;

  const { control, reset, getValues } = useForm<TValues>();

  const { open, setOpen } = useDialog();

  const handleOpen = useCallback(() => setOpen(true), [setOpen]);
  const handleClose = useCallback(() => setOpen(false), [setOpen]);

  useEffect(() => {
    if (initial) reset({ ...initial } as DefaultValues<TValues>);
    else reset();
  }, [initial, reset]);

  const onSubmit = useCallback(
    (e: { preventDefault: () => void }) => {
      e.preventDefault();
      submit(getValues());
      handleClose();
    },
    [getValues, handleClose, submit],
  );

  return {
    dialogProps: {
      open,
      handleOpen,
      onClose: handleClose,
    },
    control,
    onSubmit,
  };
};
