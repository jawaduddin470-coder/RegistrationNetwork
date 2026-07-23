import React from "react";

// The onboarding page has its own full-screen layout
// This overrides the auth layout for this specific route
export default function OnboardingLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
