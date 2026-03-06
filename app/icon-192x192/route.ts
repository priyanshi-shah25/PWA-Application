import { ImageResponse } from "next/og";
import { createElement } from "react";

export const runtime = "edge";

export async function GET() {
  const icon = createElement(
    "div",
    {
      style: {
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "linear-gradient(135deg, #111827 0%, #1f2937 100%)",
        color: "#ffffff",
        fontSize: 96,
        fontWeight: 700,
        fontFamily: "Inter, Arial, sans-serif",
      },
    },
    "AD",
  );

  return new ImageResponse(
    icon,
    {
      width: 192,
      height: 192,
    },
  );
}
