import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { headers } from "next/headers";
import { SkyMotionControl, themeScript } from "@/components/design/theme-toggle";
import "./globals.css";
import "./space.css";

const beVietnamPro = localFont({
  src: [
    {
      path: "./fonts/be-vietnam-pro/BeVietnamPro-Regular.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "./fonts/be-vietnam-pro/BeVietnamPro-Medium.woff2",
      weight: "500",
      style: "normal",
    },
    {
      path: "./fonts/be-vietnam-pro/BeVietnamPro-SemiBold.woff2",
      weight: "600",
      style: "normal",
    },
    {
      path: "./fonts/be-vietnam-pro/BeVietnamPro-Bold.woff2",
      weight: "700",
      style: "normal",
    },
  ],
  variable: "--font-be-vietnam-pro",
  display: "swap",
  preload: false,
});

// Mỗi HTML phải dùng nonce của chính request, không tái sử dụng bản dựng tĩnh.
export const dynamic = "force-dynamic";

function metadataOrigin() {
  const fallback = new URL("http://localhost:3000");
  try {
    const app = new URL(process.env.APP_URL ?? fallback);
    return ["http:", "https:"].includes(app.protocol)
      ? new URL(app.origin)
      : fallback;
  } catch {
    return fallback;
  }
}

export const metadata: Metadata = {
  metadataBase: metadataOrigin(),
  title: {
    default: "Khảo sát & phản hồi",
    template: "%s | Khảo sát & phản hồi",
  },
  description:
    "Hệ thống khảo sát và tiếp nhận phản hồi của sinh viên về môn học.",
};

export const viewport: Viewport = {
  themeColor: "#005f5a",
};

export default async function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const nonce = (await headers()).get("x-nonce");

  return (
    <html lang="vi" className={beVietnamPro.variable} suppressHydrationWarning>
      <head>
        {nonce && (
          <script
            nonce={nonce}
            dangerouslySetInnerHTML={{ __html: themeScript }}
          />
        )}
      </head>
      <body className="min-h-screen bg-app-canvas font-sans text-app-ink antialiased">
        <div aria-hidden="true" className="night-sky">
          <i className="sky-stars" />
          <i className="sky-moon" />
          <i className="sky-rock" />
          <i className="sky-rock sky-rock-far" />
          <i className="sky-meteor" />
          <i className="sky-meteor sky-meteor-far" />
        </div>
        {children}
        <SkyMotionControl />
      </body>
    </html>
  );
}
