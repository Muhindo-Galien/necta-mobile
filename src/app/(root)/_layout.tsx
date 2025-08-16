import BookmarkIcon from "../../../components/icons/BookmarkIcon";
import HomeIcon from "../../../components/icons/HomeIcon";
import SettingsIcon from "../../../components/icons/SettingIcon";
import WalletIcon from "../../../components/icons/WalletIcon";
import { BlurView } from "expo-blur";
import { Redirect, Tabs } from "expo-router";
import { Platform } from "react-native";

export default function Layout() {
  const isAuthenticated = false;

  // If user is not authenticated, redirect to login page
  if (!isAuthenticated) {
    return <Redirect href="/(onboarding)/login" />;
  }

  return (
    <Tabs
      screenOptions={({ route }) => ({
        tabBarIcon: ({ focused }) => {
          switch (route.name) {
            case "home":
              return <HomeIcon focused={focused} />;
            case "agent":
              return <WalletIcon focused={focused} />;
            case "connect":
              return <BookmarkIcon focused={focused} />;
            case "profile":
              return <SettingsIcon focused={focused} />;
            default:
              return null;
          }
        },

        headerShown: false,
        tabBarShowLabel: false,
        tabBarStyle: Platform.select({
          ios: {
            position: "absolute",
            height: 80,
            display: "flex",
            alignItems: "flex-start",
            justifyContent: "flex-start",
            flexDirection: "row",
            gap: 12,
            paddingTop: 4,
            backgroundColor: "transparent",
          },
          android: {
            bottom: 15,
            alignItems: "center",
            justifyContent: "center",
            flexDirection: "row",
            elevation: 0,
            backgroundColor: "transparent",
          },
          default: {
            shadowColor: "transparent",
            shadowOpacity: 0,
            backgroundColor: "transparent",
            borderColor: "transparent",
            border: 0,
            borderWidth: 0,
            borderTopWidth: 0,
            borderBottomWidth: 0,
            borderLeftWidth: 0,
            borderRightWidth: 0,
          },
        }),
        tabBarBackground: () => (
          <BlurView
            intensity={80}
            tint="light"
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              bottom: 0,
              right: 0,
            }}
          />
        ),
      })}
    >
      <Tabs.Screen
        name="home"
        options={{ title: "Home", headerShown: false }}
      />
      <Tabs.Screen
        name="agent"
        options={{ title: "Agent", headerShown: false }}
      />
      <Tabs.Screen
        name="connect"
        options={{ title: "Connect", headerShown: false }}
      />
      <Tabs.Screen
        name="settings"
        options={{ title: "Settings", headerShown: false }}
      />
    </Tabs>
  );
}
