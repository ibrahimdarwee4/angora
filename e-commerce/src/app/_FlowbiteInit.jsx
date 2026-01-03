"use client";

import { useEffect } from "react";

export default function FlowbiteInit() {
  useEffect(() => {
    import("flowbite").then((flowbite) => {
      // force Flowbite to re-scan DOM
      flowbite.initFlowbite?.();
    });
  }, []);

  return null;
}
