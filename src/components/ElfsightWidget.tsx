import { useEffect } from "react";

export default function ElfsightWidget() {
  useEffect(() => {
    const script = document.createElement("script");
    script.src = "https://static.elfsight.com/platform/platform.js";
    script.async = true;
    document.body.appendChild(script);
  }, []);

  return (
    <div
      className="elfsight-app-f7937236-b983-438c-93ec-d1d543b2a9e3"
      data-elfsight-app-lazy
    ></div>
  );
}
