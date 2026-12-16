"use client";
import React, { useState } from "react";
import { Button, Card, ConfigProvider, Flex, Input, Switch, Tag, Typography } from "antd";
import type { ConfigProviderProps } from "antd";
import CodeBlock from "./CodeBlock";

const { Paragraph, Text } = Typography;

const componentConfig: ConfigProviderProps = {
    button: {
        shape: "round",
        styles: { root: { boxShadow: "none" }, icon: { opacity: 0.8 } },
    },
    card: {
        styles: {
            header: { background: "var(--ant-color-primary-bg)", borderBottomColor: "var(--ant-color-primary-border)" },
            title: { color: "var(--ant-color-primary)" },
        },
    },
    input: {
        variant: "filled",
    },
    tag: {
        variant: "outlined",
        styles: { root: { borderRadius: 999 } },
    },
};

const GlobalComponentConfigDemo: React.FC = () => {
    const [enabled, setEnabled] = useState(true);

    return (
        <Flex vertical gap="middle">
            <Paragraph>
                <Text code>ConfigProvider</Text> accepts the same semantic <Text code>classNames</Text>/
                <Text code>styles</Text>, plus defaults like <Text code>variant</Text> and <Text code>shape</Text>, per
                component. Set your house style once for a whole subtree instead of on every instance. This sits
                alongside design tokens: tokens change values, component config changes structure and defaults.
            </Paragraph>
            <Flex gap="small" align="center">
                <Switch checked={enabled} onChange={setEnabled} />
                <Text>Apply component config</Text>
            </Flex>
            <ConfigProvider {...(enabled ? componentConfig : {})}>
                <Card title="Team settings" size="small">
                    <Flex vertical gap="small">
                        <Input placeholder="Team name" />
                        <Flex gap="small" wrap>
                            <Tag color="green">Active</Tag>
                            <Tag color="blue">12 members</Tag>
                        </Flex>
                        <Flex gap="small">
                            <Button type="primary">Save</Button>
                            <Button>Cancel</Button>
                        </Flex>
                    </Flex>
                </Card>
            </ConfigProvider>
            <CodeBlock
                code={`<ConfigProvider
  button={{ shape: "round", styles: { root: { boxShadow: "none" } } }}
  card={{ styles: { header: { background: "var(--ant-color-primary-bg)" } } }}
  input={{ variant: "filled" }}
  tag={{ variant: "outlined", styles: { root: { borderRadius: 999 } } }}
>
  <App />
</ConfigProvider>`}
            />
        </Flex>
    );
};

export default GlobalComponentConfigDemo;
