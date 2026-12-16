"use client";
// Must load before any antd component renders: antd v5 does not officially support React 19.
// https://ant.design/docs/react/v5-for-19
import "@ant-design/v5-patch-for-react-19";
import { AntdRegistry } from "@ant-design/nextjs-registry";
import { ConfigProvider } from "antd";
import useAntDesignTheme from "@/hooks/useAntDesignTheme";

const AntdProviders: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const { parentTheme } = useAntDesignTheme();
    return (
        <AntdRegistry>
            <ConfigProvider theme={parentTheme}>{children}</ConfigProvider>
        </AntdRegistry>
    );
};

export default AntdProviders;
