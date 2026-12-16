// Each Ant Design major version is deployed as its own site from its own branch:
//   main -> v6 (latest)   5.x -> v5
// Change CURRENT_VERSION only when cutting a new version branch.
export type AntdMajorVersion = "6" | "5";

export const CURRENT_VERSION: AntdMajorVersion = "6";

const trimSlash = (url: string) => url.replace(/\/+$/, "");

// Override per deployment with NEXT_PUBLIC_V6_URL / NEXT_PUBLIC_V5_URL (e.g. in Vercel project settings).
export const VERSION_SITES: { version: AntdMajorVersion; label: string; url: string }[] = [
    {
        version: "6",
        label: "6.x",
        url: trimSlash(process.env.NEXT_PUBLIC_V6_URL ?? "https://ant-design-theme-playground.vercel.app"),
    },
    {
        version: "5",
        label: "5.x",
        url: trimSlash(process.env.NEXT_PUBLIC_V5_URL ?? "https://ant-design-theme-playground-5x.vercel.app"),
    },
];
