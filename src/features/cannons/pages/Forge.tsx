import { useTranslation } from "react-i18next";

// components
import { Empty } from "components/Empty";

/**
 * Forge panel
 * @returns Forge component
 */
export default function Forge() {
  const { t } = useTranslation();

  return (
    <Empty
      title={t("_game:forge.empty.title")}
      hint={t("_game:forge.empty.hint")}
    />
  );
}
