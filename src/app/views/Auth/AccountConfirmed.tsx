import { useCallback, useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { getCookie, createCookie } from "some-javascript-utils/browser";

// providers
import { useHorizonApiClient } from "providers/Api";

// components
import { Spinner } from "@sito/ui";

// config
import config from "config";

// pages
import { AccountStatus } from "./SignedUp";

/**
 * AccountConfirmed page
 * @returns AccountConfirmed page component
 */
function AccountConfirmed() {
  const horizonApiClient = useHorizonApiClient();

  const navigate = useNavigate();

  const [searchParams] = useSearchParams();

  const { t } = useTranslation();

  const [validated, setValidated] = useState(false);
  const [loading, setLoading] = useState(true);

  const validate = useCallback(async () => {
    try {
      const token = searchParams.get("token");
      if (token) {
        const result = await horizonApiClient.User.validateEmail(token);
        if (result.status === 201) {
          createCookie(config.validating, 1, AccountStatus.validated);
          setValidated(true);
        }
      }
    } catch (err) {
      console.error(err);
    }
    setLoading(false);
  }, [horizonApiClient.User, searchParams]);

  useEffect(() => {
    const cookie = getCookie(config.validating);
    switch (cookie) {
      case AccountStatus.validating:
        validate();
        break;
      default:
        return navigate("/");
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="w-full h-screen flex items-center justify-center">
      <div className="bg-ocean p-10 flex flex-col gap-5 items-center rounded-md">
        {loading ? (
          <Spinner className="text-light-primary text-3xl" label={t("_accessibility:labels.loading")} />
        ) : (
          <>
            {validated ? (
              <>
                <h1 className="font-merchant font-bold text-light-primary text-3xl text-center">
                  {t("_pages:auth.accountConfirmed.title")}
                </h1>
                <p className="max-w-64 text-center text-white">
                  {t("_pages:auth.accountConfirmed.body")}
                </p>
              </>
            ) : (
              <p className="max-w-64 text-center text-error">
                {t("_accessibility:messages.notValidated")}
              </p>
            )}
            <Link to="/auth" className="sito-ui-button sito-ui-button--md sito-ui-button--outlined sito-ui-button--primary">
              {t(validated ? "_pages:auth.accountConfirmed.start" : "_accessibility:buttons.goHome")}
            </Link>
          </>
        )}
      </div>
    </div>
  );
}

export default AccountConfirmed;
