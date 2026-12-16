"use client";
import React, { useEffect, useRef, useState } from "react";
import { Button, Card, Col, ColorPicker, ConfigProvider, Descriptions, Flex, Row, Slider, Typography } from "antd";
import CodeBlock from "./CodeBlock";

const { Paragraph, Text } = Typography;

const WATCHED_VARS = ["--ant-color-primary", "--ant-color-primary-hover", "--ant-color-primary-bg", "--ant-border-radius"];

const CssVariablesDemo: React.FC = () => {
    const [colorPrimary, setColorPrimary] = useState("#328677");
    const [borderRadius, setBorderRadius] = useState(6);
    const [vars, setVars] = useState<Record<string, string>>({});
    const cardRef = useRef<HTMLDivElement>(null);

    // Read the live CSS variable values antd generated for this ConfigProvider scope.
    // antd applies new variables asynchronously (sometimes via CSSOM, which DOM observers can't see),
    // so sample a few times after each change.
    useEffect(() => {
        const read = () => {
            if (!cardRef.current) return;
            const computed = getComputedStyle(cardRef.current);
            setVars(Object.fromEntries(WATCHED_VARS.map((v) => [v, computed.getPropertyValue(v).trim()])));
        };
        const timers = [0, 50, 150, 400].map((ms) => window.setTimeout(read, ms));
        return () => timers.forEach((t) => window.clearTimeout(t));
    }, [colorPrimary, borderRadius]);

    return (
        <Row gutter={[24, 24]}>
            <Col xs={24} md={12}>
                <Paragraph>
                    In v6, CSS variable mode is <Text strong>on by default</Text>. Every component gets a{" "}
                    <Text code>css-var-*</Text> class and reads its colors, radii and sizes from{" "}
                    <Text code>--ant-*</Text> variables. Changing a token only updates the variable values, so the
                    component styles are generated once and reused, and themes switch faster.
                </Paragraph>
                <Paragraph>
                    Because the variables are on the page, your own CSS can use them too. The swatch inside the
                    card below is a plain <Text code>div</Text> styled with{" "}
                    <Text code>var(--ant-color-primary)</Text>.
                </Paragraph>
                <Flex vertical gap="small">
                    <Text>colorPrimary</Text>
                    <ColorPicker
                        value={colorPrimary}
                        onChange={(c) => setColorPrimary(c.toHexString())}
                        showText
                        disabledAlpha
                        style={{ alignSelf: "flex-start" }}
                    />
                    <Text>borderRadius: {borderRadius}px</Text>
                    <Slider min={0} max={20} value={borderRadius} onChange={setBorderRadius} />
                </Flex>
            </Col>
            <Col xs={24} md={12}>
                <ConfigProvider theme={{ token: { colorPrimary, borderRadius } }}>
                    <Card ref={cardRef} title="Scoped theme" size="small">
                        <Flex gap="small" wrap align="center">
                            <Button type="primary">Primary</Button>
                            <Button>Default</Button>
                            <div
                                style={{
                                    width: 96,
                                    height: 32,
                                    background: "var(--ant-color-primary-bg)",
                                    border: "1px solid var(--ant-color-primary)",
                                    borderRadius: "var(--ant-border-radius)",
                                    color: "var(--ant-color-primary)",
                                    display: "flex",
                                    alignItems: "center",
                                    justifyContent: "center",
                                    fontSize: 12,
                                }}
                            >
                                plain div
                            </div>
                        </Flex>
                        <Descriptions
                            size="small"
                            column={1}
                            style={{ marginTop: 16 }}
                            items={WATCHED_VARS.map((v) => ({
                                key: v,
                                label: <Text code>{v}</Text>,
                                children: <Text>{vars[v] || "…"}</Text>,
                            }))}
                        />
                    </Card>
                </ConfigProvider>
            </Col>
            <Col span={24}>
                <CodeBlock
                    code={`/* Use antd's design tokens in your own CSS (v6: no setup needed) */
.my-badge {
  background: var(--ant-color-primary-bg);
  border: 1px solid var(--ant-color-primary);
  border-radius: var(--ant-border-radius);
}

// Change the variable prefix if you need to
<ConfigProvider theme={{ cssVar: { prefix: "my-app" } }}>…</ConfigProvider>`}
                />
            </Col>
        </Row>
    );
};

export default CssVariablesDemo;
