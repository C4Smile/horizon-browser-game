import { useTranslation } from "react-i18next";

// components
import { Empty } from "components/Empty";

/**
 * Techs panel
 * @returns Techs component
 */
export default function Techs() {
  const { t } = useTranslation();

  return (
    <Empty
      title={t("_game:techs.empty.title")}
      hint={t("_game:techs.empty.hint")}
    />
  );
}
