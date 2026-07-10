import type { Meta, StoryObj } from "@storybook/react-vite";
import Badge from "./Badge";

const meta: Meta<typeof Badge> = {
  component: Badge,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
  },
  argTypes: {
    color: {
      control: "select",
      options: ["primary", "base", "info", "success", "critic", "warning"],
    },
    size: {
      control: "select",
      options: ["sm", "md", "lg"],
    },
  },
};

export default meta;

//COLORS
export const Default: StoryObj<typeof Badge> = {
  args: {
    content: "Badge",
  },
};

export const Primary: StoryObj<typeof Badge> = {
  args: {
    content: "Primary",
    color: "primary",
  },
};

export const Base: StoryObj<typeof Badge> = {
  args: {
    content: "Base",
    color: "base",
  },
};

export const Info: StoryObj<typeof Badge> = {
  args: {
    content: "Info",
    color: "info",
  },
};

export const Success: StoryObj<typeof Badge> = {
  args: {
    content: "Success",
    color: "success",
  },
};

export const Critic: StoryObj<typeof Badge> = {
  args: {
    content: "Critic",
    color: "critic",
  },
};

export const Warning: StoryObj<typeof Badge> = {
  args: {
    content: "Warning",
    color: "warning",
  },
};

//SIZES
export const Small: StoryObj<typeof Badge> = {
  args: {
    content: "Small",
    size: "sm",
  },
};

export const Medium: StoryObj<typeof Badge> = {
  args: {
    content: "Medium",
    size: "md",
  },
};

export const Large: StoryObj<typeof Badge> = {
  args: {
    content: "Large",
    size: "lg",
  },
};

//ICONS
export const WithLeftIcon: StoryObj<typeof Badge> = {
  args: {
    content: "With Left Icon",
    leftIcon: <span>🔔</span>,
  },
};

export const WithRightIcon: StoryObj<typeof Badge> = {
  args: {
    content: "With Right Icon",
    rightIcon: <span>➡️</span>,
  },
};

export const WithBothIcons: StoryObj<typeof Badge> = {
  args: {
    content: "With Both Icons",
    leftIcon: <span>🔔</span>,
    rightIcon: <span>➡️</span>,
  },
};

//CUSTOM STYLE
export const CustomStyle: StoryObj<typeof Badge> = {
  args: {
    content: "Custom Styleeeeeeeee",
    style: { maxWidth: "100px" },
  },
};
