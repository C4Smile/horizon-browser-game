import { createContext, useState, useContext, useCallback, useMemo } from "react";

// providers
import { useHorizonApiClient } from "providers/Api";

// utils
import { toLocal, fromLocal, removeFromLocal } from "utils";

// config
import config from "config";

// types
import { AccountDto } from "features/users";
import { LoggedUserDto } from "lib";
import { AccountContextType, AccountProviderProps } from "./types";

const AccountContext = createContext<AccountContextType | undefined>(undefined);

/**
 * Account Provider
 * @param props - provider props
 * @returns JSX.Element
 */
const AccountProvider = (props: AccountProviderProps) => {
  const { children } = props;

  const horizonApiClient = useHorizonApiClient();

  // seeded from storage so a remount never blanks the session while the
  // server is asked about it
  const [account, setAccount] = useState<AccountDto>(
    () => fromLocal<AccountDto>(config.user, "object") ?? {},
  );

  const logUser = useCallback((data: AccountDto) => {
    setAccount(data);
    toLocal(config.user, data);
  }, []);

  const logoutUser = useCallback(() => {
    setAccount({});
    removeFromLocal(config.user);
  }, []);

  const logUserFromLocal = useCallback(async () => {
    const loggedUser = fromLocal<LoggedUserDto>(config.user, "object");
    if (!loggedUser?.token || !loggedUser.user) return logoutUser();

    try {
      const { status } = await horizonApiClient.User.getSession();

      // only the server turning the token down ends the session. A server that
      // is down, restarting or answering 500 must not cost the player their
      // login: the stored session stays and the next attempt refreshes it.
      if (status === 401 || status === 403) return logoutUser();
      if (status !== 200) return;

      const request = await horizonApiClient.User.fetchOwner(loggedUser.user.id);
      const horizonUser = await request.json();
      setAccount(horizonUser?.id ? { ...loggedUser, horizonUser } : loggedUser);
    } catch (err) {
      // the request never made it: keep what we have rather than logging out
      console.error(err);
    }
  }, [logoutUser, horizonApiClient.User]);

  const value = useMemo(
    () => ({ account, logUser, logoutUser, logUserFromLocal }),
    [account, logUser, logoutUser, logUserFromLocal],
  );

  return <AccountContext.Provider value={value}>{children}</AccountContext.Provider>;
};

/**
 * useAccount hook
 * @returns function hook
 */
const useAccount = (): AccountContextType => {
  const context = useContext(AccountContext);
  if (context === undefined) throw new Error("accountContext must be used within a Provider");
  return context;
};

// eslint-disable-next-line react-refresh/only-export-components
export { AccountProvider, useAccount };
