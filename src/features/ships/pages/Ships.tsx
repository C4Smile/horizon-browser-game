import { useTranslation } from "react-i18next";

// components
import { Empty } from "components/Empty";

/**
 * Ships panel
 * @returns Ships component
 */
export default function Ships() {
  const { t } = useTranslation();

  return (
    <Empty
      title={t("_game:ships.empty.title")}
      hint={t("_game:ships.empty.hint")}
    />
  );
}
