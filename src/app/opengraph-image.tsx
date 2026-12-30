import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const alt = "Aethrix Nexus Nova. Software that runs your whole business.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  const mark = await readFile(join(process.cwd(), "public/logo-mark.png"), "base64");
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "linear-gradient(#f4f8ff, #d5e4ff 50%, #9dc0ff)",
          color: "#0b1437",
          padding: "64px 72px",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 24, fontSize: 38, fontWeight: 700 }}>
          {/* eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text */}
          <img src={`data:image/png;base64,${mark}`} width={92} height={92} />
          Aethrix Nexus Nova
        </div>
        <div style={{ fontSize: 92, fontWeight: 800, lineHeight: 1.02, letterSpacing: "-0.04em", maxWidth: 1020 }}>
          Software that runs your whole business.
        </div>
      </div>
    ),
    size
  );
}
