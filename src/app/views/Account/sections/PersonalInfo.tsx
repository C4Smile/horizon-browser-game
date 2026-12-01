import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { useQuery } from "@tanstack/react-query";
import { useForm, Controller } from "react-hook-form";
import loadable from "@loadable/component";

// components

// providers
import { useNotification } from "providers/Notification";
import { useAccount } from "providers/Account";
import { queryClient, useHorizonApiClient } from "providers/Api";
import { Button, Spinner } from "@sito/ui";

// utils
import { errorStatus, ReactQueryKeys } from "utils";

// types
import { HorizonUserDto } from "features/users";
import { isHttpFailure, PhotoDto } from "lib";
import { PersonalInfoFormDto } from "../types";

// pages
const NotFound = loadable(() => import("../../NotFound/NotFound"));

/**
 * PersonalInfo
 * @returns PersonalInfo page Component
 */
function PersonalInfo() {
  const { t } = useTranslation();

  const { account } = useAccount();
  const horizonApiClient = useHorizonApiClient();

  const id = account?.horizonUser?.id;

  const [notFound, setNotFound] = useState(false);

  const { setNotification } = useNotification();
  const [saving, setSaving] = useState(false);
  const [lastUpdate, setLastUpdate] = useState<string>();

  const { handleSubmit, reset, control } = useForm<PersonalInfoFormDto>();

  const [photo, setPhoto] = useState<PhotoDto>();

  const userQuery = useQuery({
    queryKey: [ReactQueryKeys.Users, id],
    queryFn: () => horizonApiClient.User.getById(Number(id)),
    enabled: id !== undefined,
  });

  const user: HorizonUserDto | undefined =
    userQuery.data && !isHttpFailure(userQuery.data) ? userQuery.data : undefined;

  const onSubmit = async (d: PersonalInfoFormDto) => {
    if (!photo) {
      setNotification("images", {}, "bad");
      return;
    }

    setSaving(true);
    try {
      const { error, status } = await horizonApiClient.User.update({ ...d, id: Number(id) }, photo);

      setNotification(String(status), { model: t("_entities:entities.user") });
      setLastUpdate(new Date().toDateString());
      if (error) console.error(error.message);
      else await queryClient.invalidateQueries({ queryKey: [ReactQueryKeys.Users, id] });
    } catch (e) {
      console.error(e);
      setNotification(errorStatus(e), { model: t("_entities:entities.user") });
    }
    setSaving(false);
  };

  const { data: userData } = userQuery;

  useEffect(() => {
    if (userData && isHttpFailure(userData)) {
      console.error(userData.error.message);
      if (userData.status === 404) setNotFound(true);
    }
  }, [userData]);

  useEffect(() => {
    if (user) {
      if (user.image) setPhoto(user.image);
      reset({ ...user } as unknown as PersonalInfoFormDto);
      setLastUpdate(String(user.lastUpdate));
    }

    if (!id) {
      setPhoto(undefined);
      reset({
        id: undefined,
        username: "",
        password: "",
        name: "",
        email: "",
        phone: "",
        address: "",
        identification: "",
      });
    }
  }, [id, reset, user]);

  return notFound ? (
    <NotFound />
  ) : (
    <form onSubmit={handleSubmit(onSubmit)} className="form">
      <h2 className="text-1xl md:text-2xl font-bold">{t("_pages:settings.links.account")}</h2>
      {userQuery.isLoading ? (
        <Spinner className="text-primary text-2xl mb-10" label={t("_accessibility:labels.loading")} />
      ) : (
        <div className={id && lastUpdate ? "" : "mt-5"}>
          {id && lastUpdate && (
            <p className="text-sm mb-10">
              {t("_accessibility:labels.lastUpdate")} {new Date(lastUpdate).toLocaleDateString("es-ES")}
            </p>
          )}
        </div>
      )}
      <div>
        <label>{t("_entities:user.name.label")}</label>
        {/* User Name */}
        <Controller
          control={control}
          disabled={userQuery.isLoading || saving}
          name="name"
          render={({ field }) => (
            <input
              {...field}
              type="text"
              name="name"
              id="name"
              placeholder={t("_entities:user.name.placeholder")}
              required
            />
          )}
        />
      </div>

      <div>
        <label>{t("_entities:user.email.label")}</label>
        {/* User Email */}
        <Controller
          control={control}
          name="email"
          disabled={userQuery.isLoading || saving}
          render={({ field }) => (
            <input
              {...field}
              type="email"
              name="email"
              id="email"
              placeholder={t("_entities:user.email.placeholder")}
              required
            />
          )}
        />
      </div>
      <div>
        <label>{t("_entities:user.username.label")}</label>
        {/* User Username */}
        <Controller
          control={control}
          disabled={userQuery.isLoading || saving}
          name="username"
          render={({ field }) => (
            <input
              {...field}
              type="text"
              name="username"
              id="username"
              placeholder={t("_entities:user.username.placeholder")}
              required
            />
          )}
        />
      </div>
      <Button type="submit" variant="submit" color="primary" loading={userQuery.isLoading || saving} className="mb-5">
        {t("_accessibility:buttons.save")}
      </Button>
    </form>
  );
}

export default PersonalInfo;
