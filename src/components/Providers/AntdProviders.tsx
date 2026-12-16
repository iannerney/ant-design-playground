"use client";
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
