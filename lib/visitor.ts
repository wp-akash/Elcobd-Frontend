type ClientHints = {
  brands?: { brand: string; version: string }[];
  mobile?: boolean;
  platform?: string;
  getHighEntropyValues?: (hints: string[]) => Promise<{ platformVersion?: string; model?: string }>;
};

/** Details added to the enquiry email. Each is a plain string for the template. */
export type VisitorDetails = Record<
  "device" | "os" | "browser" | "ip" | "country" | "screen" | "submitted_at",
  string
>;

const unknown = "Not available";

// Order matters: most browsers also claim to be Chrome or Safari.
const browsers: [string, RegExp][] = [
  ["Microsoft Edge", /Edg(?:e|A|iOS)?\/([\d.]+)/],
  ["Opera", /(?:OPR|OPT)\/([\d.]+)/],
  ["Samsung Internet", /SamsungBrowser\/([\d.]+)/],
  ["Firefox", /(?:Firefox|FxiOS)\/([\d.]+)/],
  ["Facebook in-app browser", /FBAV\/([\d.]+)/],
  ["Chrome", /(?:Chrome|CriOS)\/([\d.]+)/],
  ["Safari", /Version\/([\d.]+).*Safari/],
];

function getBrowser(ua: string, hints?: ClientHints): string {
  if (hints?.brands?.some(({ brand }) => brand === "Brave")) return "Brave";
  for (const [name, pattern] of browsers) {
    const version = ua.match(pattern)?.[1];
    if (version) return `${name} ${version.split(".")[0]}`;
  }
  return unknown;
}

async function getDeviceAndOs(ua: string, hints?: ClientHints): Promise<{ device: string; os: string }> {
  const { platformVersion = "", model = "" } =
    (await hints?.getHighEntropyValues?.(["platformVersion", "model"]).catch(() => undefined)) ?? {};

  if (/iPhone|iPod/.test(ua)) {
    return { device: "Mobile (iPhone)", os: "iOS" };
  }
  // iPads report themselves as Macs, but no Mac has a touch screen.
  if (/iPad/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1)) {
    return { device: "Tablet (iPad)", os: "iPadOS" };
  }
  if (/Android/.test(ua)) {
    const kind = /Mobile/.test(ua) ? "Mobile" : "Tablet";
    const version = platformVersion.split(".")[0] || ua.match(/Android ([\d.]+)/)?.[1] || "";
    return { device: model ? `${kind} (${model})` : `${kind} (Android)`, os: `Android ${version}`.trim() };
  }
  if (/Macintosh/.test(ua)) {
    return { device: "Mac (MacBook or iMac)", os: "macOS" };
  }
  if (/Windows/.test(ua)) {
    // The user agent says "Windows NT 10.0" for both; only client hints differ.
    const major = Number(platformVersion.split(".")[0]);
    const version = major >= 13 ? "11" : major > 0 ? "10" : "10 or 11";
    return { device: "Windows PC or laptop", os: `Windows ${/NT 10/.test(ua) ? version : "(older version)"}` };
  }
  if (/CrOS/.test(ua)) return { device: "Chromebook", os: "ChromeOS" };
  if (/Linux/.test(ua)) return { device: "Linux PC or laptop", os: "Linux" };
  return { device: unknown, os: unknown };
}

/** Cloudflare answers this path on the live domain; it does not exist on localhost. */
async function getIpAndCountry(): Promise<{ ip: string; country: string }> {
  try {
    const response = await fetch("/cdn-cgi/trace", { cache: "no-store", signal: AbortSignal.timeout(3000) });
    const text = response.ok ? await response.text() : "";
    const code = text.match(/^loc=([A-Z]{2})$/m)?.[1];
    return {
      ip: text.match(/^ip=(.+)$/m)?.[1] ?? unknown,
      country: (code && new Intl.DisplayNames("en", { type: "region" }).of(code)) || unknown,
    };
  } catch {
    return { ip: unknown, country: unknown };
  }
}

export async function getVisitorDetails(): Promise<VisitorDetails> {
  const ua = navigator.userAgent;
  const hints = (navigator as Navigator & { userAgentData?: ClientHints }).userAgentData;
  const [deviceAndOs, ipAndCountry] = await Promise.all([getDeviceAndOs(ua, hints), getIpAndCountry()]);

  return {
    ...deviceAndOs,
    ...ipAndCountry,
    browser: getBrowser(ua, hints),
    screen: `${window.screen.width} x ${window.screen.height}`,
    submitted_at: `${new Intl.DateTimeFormat("en-GB", {
      dateStyle: "medium",
      timeStyle: "short",
      hour12: true,
      timeZone: "Asia/Dhaka",
    }).format(new Date())} (Dhaka)`,
  };
}
