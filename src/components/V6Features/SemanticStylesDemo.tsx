"use client";
import React, { useState } from "react";
import { Button, Card, Checkbox, Col, Flex, Input, Row, Segmented, Typography, theme } from "antd";
import type { ButtonProps, CardProps, InputProps } from "antd";
import { SearchOutlined, SettingOutlined } from "@ant-design/icons";
import CodeBlock from "./CodeBlock";

const { Paragraph, Text } = Typography;

type DemoComponent = "Button" | "Card" | "Input";

// The semantic parts each component exposes in v6 (see each component's "Semantic DOM" docs).
const SEMANTIC_PARTS: Record<DemoComponent, string[]> = {
    Button: ["root", "icon", "content"],
    Card: ["root", "header", "title", "extra", "body", "actions"],
    Input: ["root", "prefix", "input", "suffix", "count"],
};

const PART_COLORS = ["#eb2f96", "#fa8c16", "#13c2c2", "#722ed1", "#52c41a", "#2f54eb"];

const SemanticStylesDemo: React.FC = () => {
    const { token } = theme.useToken();
    const [component, setComponent] = useState<DemoComponent>("Card");
    const [selected, setSelected] = useState<string[]>(["header", "body"]);

    const parts = SEMANTIC_PARTS[component];

    const styles = Object.fromEntries(
        selected.map((part) => {
            const color = PART_COLORS[parts.indexOf(part) % PART_COLORS.length];
            return [part, { outline: `2px dashed ${color}`, outlineOffset: 2, background: `${color}14` }];
        }),
    );

    const changeComponent = (next: DemoComponent) => {
        setComponent(next);
        setSelected(SEMANTIC_PARTS[next].slice(0, 2));
    };

    const preview = () => {
        switch (component) {
            case "Button":
                return (
                    <Button type="primary" icon={<SearchOutlined />} styles={styles as ButtonProps["styles"]}>
                        Search
                    </Button>
                );
            case "Card":
                return (
                    <Card
                        title="Card title"
                        extra={<a href="#">More</a>}
                        actions={[<SettingOutlined key="settings" />]}
                        styles={styles as CardProps["styles"]}
                        style={{ width: "100%" }}
                    >
                        Card body content
                    </Card>
                );
            case "Input":
                return (
                    <Input
                        prefix={<SearchOutlined />}
                        suffix="kg"
                        showCount
                        maxLength={20}
                        defaultValue="Semantic input"
                        styles={styles as InputProps["styles"]}
                    />
                );
        }
    };

    const code = `<${component}
  styles={{
${selected.map((p) => `    ${p}: { /* … */ },`).join("\n") || "    // pick a part"}
  }}
  classNames={{ ${selected[0] ?? "root"}: "my-${selected[0] ?? "root"}" }}
/>`;

    return (
        <Row gutter={[24, 24]}>
            <Col xs={24} md={12}>
                <Paragraph>
                    Every v6 component accepts <Text code>classNames</Text> and <Text code>styles</Text> keyed by its
                    named internal parts (&ldquo;semantic DOM&rdquo;). You can style a card&apos;s header or a
                    button&apos;s icon directly, without targeting <Text code>.ant-*</Text> selectors that can change
                    between releases.
                </Paragraph>
                <Flex vertical gap="middle">
                    <Segmented<DemoComponent>
                        options={["Button", "Card", "Input"]}
                        value={component}
                        onChange={changeComponent}
                    />
                    <Checkbox.Group
                        value={selected}
                        onChange={(v) => setSelected(v as string[])}
                        options={parts.map((p, i) => ({
                            value: p,
                            label: (
                                <Text style={{ color: PART_COLORS[i % PART_COLORS.length] }} strong>
                                    {p}
                                </Text>
                            ),
                        }))}
                    />
                </Flex>
            </Col>
            <Col xs={24} md={12}>
                <Flex
                    align="center"
                    justify="center"
                    style={{
                        minHeight: 180,
                        padding: token.paddingLG,
                        background: token.colorFillQuaternary,
                        borderRadius: token.borderRadiusLG,
                    }}
                >
                    {preview()}
                </Flex>
            </Col>
            <Col span={24}>
                <CodeBlock code={code} />
            </Col>
        </Row>
    );
};

export default SemanticStylesDemo;
