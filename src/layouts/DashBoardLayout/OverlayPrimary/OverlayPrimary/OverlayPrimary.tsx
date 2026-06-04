import { GeneralBlock } from "../GeneralBlock/GeneralBlock";
import { Login } from "@/layouts/Login";
import { observer } from "mobx-react-lite";
import { useEffect, useState } from "react";
import { DefaultLoader } from "@/components/loaders/DefaultLoader/DefaultLoader";
import { UserPanel } from "@/components/modals/UserPanel/UserPanel";
import { userStore } from "@/stores/UserStore";
import { authStore } from "@/stores/AuthStore";
import { MenuLeft } from "../MenuLeft";
import { MiniNotificationsManager } from "@/components/Notifications/MiniNotification/MiniNotificationsManager";
import { ChangesBox } from "@/components/Notifications/Changes/ChangesBox";

export const OverlayPrimary = observer(() => {
  const [viewDefaultLoad, setViewDefaultLoad] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem("api_token");
    if (token) {
      authStore.checkAuth();
    }
  }, []);

  useEffect(() => {
    // Показываем лоадер если что-то загружается
    if (authStore.isLoading || userStore.isLoading) {
      setViewDefaultLoad(true);
    }
  }, [authStore.isLoading, userStore.isLoading]);

  if (viewDefaultLoad || userStore.isLoading) {
    return (
      <DefaultLoader
        elementIsReady={!authStore.isLoading && !userStore.isLoading}
        callBackEndAnimation={() => setViewDefaultLoad(false)}
      />
    );
  }

  return (
    <>
      {!userStore.isLoading && (
        <>
          {!authStore.neededLogin ? (
            <>
              <MenuLeft />
              <GeneralBlock />
              <UserPanel />
              <ChangesBox />
            </>
          ) : (
            <Login />
          )}
          <MiniNotificationsManager />
        </>
      )}
    </>
  );
});
