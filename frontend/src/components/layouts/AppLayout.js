import React from "react";
import { usePlatform } from "@/hooks/usePlatform";
import WebLayout from "./WebLayout";
import MobileLayout from "./MobileLayout";

const AppLayout = ({ children }) => {
  const { isNative } = usePlatform();

  if (isNative) {
    return <MobileLayout>{children}</MobileLayout>;
  }

  return <WebLayout>{children}</WebLayout>;
};

export default AppLayout;

