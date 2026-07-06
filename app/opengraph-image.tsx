import { ImageResponse } from "next/og";

export const alt = "Nadi Automation";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OgImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "flex-start",
          backgroundColor: "#1A1A5E",
          padding: "80px",
          fontFamily: "sans-serif",
        }}
      >
        <svg
          width="220"
          height="48"
          viewBox="0 0 220 48"
          fill="none"
          style={{ marginBottom: 40 }}
        >
          <path
            d="M0 24 H60 L75 8 L95 40 L115 4 L130 24 H220"
            stroke="#4F46E5"
            strokeWidth="4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
        <div
          style={{
            fontSize: 64,
            fontWeight: 700,
            color: "#F4F4FB",
            lineHeight: 1.1,
            maxWidth: 900,
          }}
        >
          Your business, running a little more by itself.
        </div>
        <div
          style={{
            marginTop: 28,
            fontSize: 28,
            color: "#C7C6E8",
          }}
        >
          Nadi Automation, built and monitored by Faris Irfan
        </div>
      </div>
    ),
    { ...size }
  );
}
