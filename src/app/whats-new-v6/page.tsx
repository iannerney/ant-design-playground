"use client";

import React from "react";
import { Alert, Card, Divider, Flex, Typography } from "antd";
import AntDesignLayout from "@/components/Layouts/AntDesignLayout";
import CssVariablesDemo from "@/components/V6Features/CssVariablesDemo";
import SemanticStylesDemo from "@/components/V6Features/SemanticStylesDemo";
import FunctionStylesDemo from "@/components/V6Features/FunctionStylesDemo";
import GlobalComponentConfigDemo from "@/components/V6Features/GlobalComponentConfigDemo";
import CodeBlock from "@/components/V6Features/CodeBlock";

const { Title, Paragraph, Text, Link } = Typography;

export default function WhatsNewV6Page() {
    return (
        <AntDesignLayout>
            <div style={{ padding: "24px", maxWidth: "1100px", margin: "0 auto" }}>
                <Title level={2}>What&apos;s new in v6 theming</Title>
                <Paragraph type="secondary">
                    Design tokens, algorithms and component tokens work the same as in v5 (see the{" "}
                    <Link href="/">theme playground</Link>). v6 adds the features below. Switch to 5.x in the header
                    to compare.
                </Paragraph>

                <Divider />

                <Flex vertical gap="large">
                    <Card title="1. CSS variables by default">
                        <CssVariablesDemo />
                    </Card>

                    <Card title="2. Semantic classNames & styles">
                        <SemanticStylesDemo />
                    </Card>

                    <Card title="3. Styles as a function of props">
                        <FunctionStylesDemo />
                    </Card>

                    <Card title="4. Component-level config in ConfigProvider">
                        <GlobalComponentConfigDemo />
                    </Card>

                    <Card title="5. Zero-runtime mode">
                        <Flex vertical gap="middle">
                            <Paragraph style={{ margin: 0 }}>
                                Setting <Text code>theme.zeroRuntime</Text> turns off CSS-in-JS style generation
                                entirely. You import antd&apos;s prebuilt stylesheet and theme it through the CSS
                                variables from section 1. This suits apps that want static CSS (strict CSP, no runtime
                                style injection, smaller client work), at the cost of not customizing tokens in
                                JavaScript at runtime.
                            </Paragraph>
                            <Alert
                                type="info"
                                showIcon
                                title="Not enabled on this site"
                                description="This playground needs runtime token changes, so zero-runtime mode is shown as code only."
                            />
                            <CodeBlock
                                code={`import "antd/dist/antd.css";

<ConfigProvider theme={{ zeroRuntime: true }}>
  <App />
</ConfigProvider>

/* then theme with plain CSS */
:root { --ant-color-primary: #328677; }`}
                            />
                        </Flex>
                    </Card>
                </Flex>
            </div>
        </AntDesignLayout>
    );
}
