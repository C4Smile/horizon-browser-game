import { useTranslation } from "react-i18next";
import { Dialog, DialogActions } from "@sito/ui";

// icons
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faClose } from "@fortawesome/free-solid-svg-icons";

// types
import { FormDialogProps } from "./types";

/**
 * @param props - component properties
 * @returns FormDialog component
 */
function FormDialog(props: FormDialogProps) {
  const { t } = useTranslation();

  const { dialogProps, onSubmit, title, children } = props;

  const { open, onClose } = dialogProps;

  return (
    <Dialog
      open={open}
      onClose={onClose}
      onSubmit={onSubmit}
      title={title}
      ariaLabel={title ? undefined : t("_accessibility:labels.form")}
      className="min-w-80"
      closeLabel={t("_accessibility:buttons.close")}
      closeIcon={<FontAwesomeIcon icon={faClose} />}
    >
      {children}
      <DialogActions
        primaryType="submit"
        primaryText={t("_accessibility:buttons.save")}
        cancelText={t("_accessibility:buttons.cancel")}
        onCancel={onClose}
      />
    </Dialog>
  );
}

export default FormDialog;
