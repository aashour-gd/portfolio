import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

// Default social preview, 1200x630, built from the site logo, theme and display font.
// Pages that set their own openGraph/twitter image override this one.
export const alt =
  "Ahmed Ashour, Senior Product Designer. I turn complex problems into products people love to use.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  const [logo, geistBold, geistRegular] = await Promise.all([
    readFile(join(process.cwd(), "public/logo.png")),
    readFile(
      join(process.cwd(), "node_modules/geist/dist/fonts/geist-sans/Geist-Bold.ttf"),
    ),
    readFile(
      join(process.cwd(), "node_modules/geist/dist/fonts/geist-sans/Geist-Regular.ttf"),
    ),
  ]);
  const logoSrc = `data:image/png;base64,${logo.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#09090b",
          padding: "80px",
          fontFamily: "Geist",
        }}
      >
        {/* Accent glow */}
        <div
          style={{
            position: "absolute",
            top: -180,
            right: -120,
            width: 620,
            height: 620,
            borderRadius: "50%",
            background: "rgba(48, 85, 217, 0.28)",
            filter: "blur(80px)",
            display: "flex",
          }}
        />
        {/* Logo */}
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <img src={logoSrc} width={96} height={96} alt="" />
          <span
            style={{
              fontSize: 26,
              fontWeight: 400,
              color: "#a1a1aa",
              letterSpacing: "0.18em",
              textTransform: "uppercase",
            }}
          >
            aashour.com
          </span>
        </div>

        {/* Text */}
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              fontSize: 72,
              fontWeight: 700,
              color: "#fafafa",
              lineHeight: 1.05,
              letterSpacing: "-0.02em",
              display: "flex",
            }}
          >
            Ahmed Ashour, Senior Product Designer.
          </div>
          <div
            style={{
              marginTop: 28,
              fontSize: 36,
              fontWeight: 400,
              color: "#27b5e6",
              display: "flex",
            }}
          >
            I turn complex problems into products people love to use.
          </div>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Geist", data: geistBold, weight: 700, style: "normal" },
        { name: "Geist", data: geistRegular, weight: 400, style: "normal" },
      ],
    },
  );
}
