import { Redirect, Slot } from 'expo-router';

export default function OnboardingLayout() {
  const isAuthenticated = false;

  // If user is already authenticated, redirect to home page
  if (isAuthenticated) {
    return <Redirect href="/(root)/home" />;
  }

  // Otherwise, render the onboarding screens
  return <Slot />;
}
