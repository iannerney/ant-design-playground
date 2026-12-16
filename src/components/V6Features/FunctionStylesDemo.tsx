"use client";
import React from "react";
import { Button, Flex, Typography } from "antd";
import type { ButtonProps } from "antd";
import { DeleteOutlined, DownloadOutlined, PlusOutlined } from "@ant-design/icons";
import CodeBlock from "./CodeBlock";

const { Paragraph, Text } = Typography;

// One styles function shared by every button: the styling depends on each button's own props.
const buttonStyles: ButtonProps["styles"] = ({ props }) => ({
    root: {
        fontWeight: props.type === "primary" ? 600 : 400,
        letterSpacing: props.danger ? "0.04em" : undefined,
        textTransform: props.danger ? "uppercase" : undefined,
    },
    icon: {
        transform: props.danger ? "rotate(-12deg)" : undefined,
    },
});

const FunctionStylesDemo: React.FC = () => (
    <Flex vertical gap="middle">
        <Paragraph>
            <Text code>classNames</Text> and <Text code>styles</Text> can also be <Text strong>functions</Text> that
            receive the component&apos;s props. Write one rule set and let each instance resolve it from its own{" "}
            <Text code>type</Text>, <Text code>danger</Text>, <Text code>size</Text> and so on.
        </Paragraph>
        <Flex gap="small" wrap>
            <Button styles={buttonStyles} type="primary" icon={<PlusOutlined />}>
                Create
            </Button>
            <Button styles={buttonStyles} icon={<DownloadOutlined />}>
                Export
            </Button>
            <Button styles={buttonStyles} danger icon={<DeleteOutlined />}>
                Delete
            </Button>
        </Flex>
        <CodeBlock
            code={`const buttonStyles: ButtonProps["styles"] = ({ props }) => ({
  root: {
    fontWeight: props.type === "primary" ? 600 : 400,
    textTransform: props.danger ? "uppercase" : undefined,
  },
  icon: { transform: props.danger ? "rotate(-12deg)" : undefined },
});

<Button styles={buttonStyles} type="primary">Create</Button>
<Button styles={buttonStyles} danger>Delete</Button>`}
        />
    </Flex>
);

export default FunctionStylesDemo;
