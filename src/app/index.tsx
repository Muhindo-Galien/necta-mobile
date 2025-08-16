import React from "react";
import { Redirect } from "expo-router";
import * as Notifications from "expo-notifications";

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldPlaySound: true,
    shouldSetBadge: true,
    shouldShowBanner: true,
    shouldShowList: true,
    priority: Notifications.AndroidNotificationPriority.MAX,
  }),
});


export default function Page() {
  const authLoading = false;
  const pinLoading = false;
  const isAuthenticated = true;
  const needsPinProtection = false;

  const getRouteState = () => {
    if (authLoading || pinLoading) return "loading";
    if (!isAuthenticated) return "unauthenticated";
    if (needsPinProtection) return "pinProtection";
    return "home";
  };

  const routeState = getRouteState();

  switch (routeState) {
    case "loading":
      return null;

    case "unauthenticated":
      return <Redirect href="/(onboarding)" />;

    case "pinProtection":
      return <Redirect href="/pin-protection" />;

    case "home":
    default:
      return <Redirect href="/(root)/home" />;
  }
}

