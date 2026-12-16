"use client";
import { Select } from "antd";
import { usePathname } from "next/navigation";
import { CURRENT_VERSION, VERSION_SITES, type AntdMajorVersion } from "@/config/versions";

/**
 * Switches between the per-version deployments, keeping the current page path
 * (e.g. /tag-input on v5 -> /tag-input on v6), like ant.design / 5x.ant.design.
 */
const VersionSwitcher: React.FC = () => {
    const pathname = usePathname();

    const handleChange = (version: AntdMajorVersion) => {
        if (version === CURRENT_VERSION) return;
        const site = VERSION_SITES.find((s) => s.version === version);
        // Full navigation to a different deployment, not an internal Next.js route.
        // eslint-disable-next-line @next/next/no-location-assign-relative-destination
        if (site) window.location.href = `${site.url}${pathname ?? "/"}`;
    };

    return (
        <Select<AntdMajorVersion>
            aria-label="Ant Design version"
            size="small"
            value={CURRENT_VERSION}
            onChange={handleChange}
            options={VERSION_SITES.map((s) => ({ value: s.version, label: s.label }))}
            style={{ width: 72 }}
            popupMatchSelectWidth={false}
        />
    );
};

export default VersionSwitcher;
