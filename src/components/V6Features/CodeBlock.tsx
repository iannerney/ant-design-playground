"use client";
import { theme } from "antd";

const CodeBlock: React.FC<{ code: string }> = ({ code }) => {
    const { token } = theme.useToken();
    return (
        <pre
            style={{
                margin: 0,
                padding: token.paddingSM,
                background: token.colorFillTertiary,
                borderRadius: token.borderRadius,
                fontFamily: token.fontFamilyCode,
                fontSize: token.fontSizeSM,
                overflowX: "auto",
                whiteSpace: "pre",
            }}
        >
            <code>{code}</code>
        </pre>
    );
};

export default CodeBlock;
