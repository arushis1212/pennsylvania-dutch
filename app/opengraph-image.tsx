import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { SITE_NAME } from "@/lib/site";

export const alt = "DeitschLingo: learn Pennsylvania Dutch with Dobbin the horse";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpenGraphImage() {
  const dobbin = await readFile(join(process.cwd(), "public/images/dobbin/dobbin-wave.png"), "base64");
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", background: "#fbf6ec", border: "24px solid #c8402f", padding: 48 }}>
        <div style={{ display: "flex", flexDirection: "column", flex: 1 }}>
          <div style={{ fontSize: 38, color: "#a83124" }}>{SITE_NAME}</div>
          <div style={{ fontSize: 82, lineHeight: 1.05, color: "#382719", marginTop: 16 }}>Learn Pennsylvania Dutch</div>
          <div style={{ fontSize: 34, color: "#63432a", marginTop: 28 }}>Free lessons, phrases and a dictionary, guided by a horse who can&apos;t speak it.</div>
        </div>
        {/* eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text */}
        <img src={`data:image/png;base64,${dobbin}`} width={360} height={480} style={{ objectFit: "contain" }} />
      </div>
    ),
    size,
  );
}
