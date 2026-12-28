import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

import { siteConfig } from "@/lib/site";

export const alt = siteConfig.title;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpengraphImage() {
  const logo = await readFile(join(process.cwd(), "public/logo/logo.png"));
  const logoSrc = `data:image/png;base64,${logo.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "80px 96px",
          background: siteConfig.colors.cream,
          color: siteConfig.colors.brand,
        }}
      >
        <img src={logoSrc} width={495} height={160} alt="" />
        <div
          style={{
            marginTop: 48,
            fontSize: 60,
            fontWeight: 700,
            lineHeight: 1.1,
            maxWidth: 900,
          }}
        >
          Focused work, clearly delivered
        </div>
        <div
          style={{
            marginTop: 24,
            fontSize: 30,
            lineHeight: 1.4,
            maxWidth: 900,
            opacity: 0.8,
          }}
        >
          {siteConfig.description}
        </div>
      </div>
    ),
    size,
  );
}
