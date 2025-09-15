"use client";

import WebsiteScreen from "../website-screen";

export default function Page() {
  const handleGetStarted = () => {
    console.log("Get started clicked");
    // Implement your get started logic here
  };

  return <WebsiteScreen onGetStarted={handleGetStarted} />;
}
