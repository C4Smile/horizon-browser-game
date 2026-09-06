import { useCallback, useEffect } from "react";
import { Dialog, useDialog } from "@sito/ui";
import { useTranslation } from "react-i18next";

// icons
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faClose } from "@fortawesome/free-solid-svg-icons";

// providers
import { useActionPanel } from "providers/ActionPanel";

// types
import { PanelProps } from "./types";

/**
 * Panel
 * @param props - Props
 * @returns Panel component
 */
function Panel(props: PanelProps) {
  const { children, id } = props;

  const { t } = useTranslation();

  const { showPanel, setShowPanel } = useActionPanel();

  // useDialog hands back fresh handlers on every render, so the effect below
  // depends on the stable setter instead of handleOpen.
  const { open, setOpen } = useDialog();

  useEffect(() => {
    if (showPanel) setOpen(true);
  }, [showPanel, setOpen]);

  const onExitComplete = useCallback(() => setShowPanel(null), [setShowPanel]);

  return (
    <Dialog
      dialogId={`${id ?? "action"}-panel`}
      open={open}
      onClose={() => setOpen(false)}
      onExitComplete={onExitComplete}
      ariaLabel={t("_accessibility:labels.panel")}
      closeLabel={t("_accessibility:buttons.close")}
      closeIcon={<FontAwesomeIcon icon={faClose} />}
      className="bg-ocean border border-light-primary/20 min-w-[350px] max-w-[600px] min-h-[400px] max-h-[95vh] overflow-auto"
      // the library paints its close in error red; closing a panel is not a danger
      closeButtonClassName="!text-light-primary hover:!text-error"
    >
      {children}
    </Dialog>
  );
}

export default Panel;
