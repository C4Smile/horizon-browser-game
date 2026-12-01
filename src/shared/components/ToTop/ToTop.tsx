import { useState, useCallback, useEffect } from "react";
import { scrollTo } from "some-javascript-utils/browser";
import { useTranslation } from "react-i18next";
import { IconButton } from "@sito/ui";

// components
import { Chevron } from "components/Chevron";

// types
import { ToTopProps } from "./types";

/**
 * ToTop
 * @param props - Props
 * @returns ToTop component
 */
function ToTop(props: ToTopProps) {
  const { dealer } = props;

  const { t } = useTranslation();

  const scroll = useCallback(() => {
    scrollTo(0, 0, dealer);
  }, [dealer]);

  const [show, setShow] = useState(false);

  const onScroll = useCallback(() => {
    if ((dealer?.scrollTop ?? 0) > 100) setShow(true);
    else setShow(false);
  }, [dealer]);

  useEffect(() => {
    dealer?.addEventListener("scroll", onScroll);
    return () => {
      dealer?.removeEventListener("scroll", onScroll);
    };
  }, [dealer, onScroll]);

  return (
    <IconButton
      onClick={scroll}
      color="primary"
      aria-label={t("_accessibility:buttons.toTop")}
      icon={<Chevron className="rotate-180 text-white" />}
      className={`${show ? "scale-100" : "scale-0"} transition duration-300 ease-in-out fixed rounded-full bottom-5 right-10 z-10`}
    />
  );
}

export default ToTop;
