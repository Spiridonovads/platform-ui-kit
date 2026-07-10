import type { Meta, StoryObj } from "@storybook/react-vite";
import Button from "./Button";

const meta: Meta<typeof Button> = {
  component: Button,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
  },
  argTypes: {
    buttonType: {
      control: "select",
      options: ["default", "primary", "tertiary", "critic"],
    },
    size: {
      control: "select",
      options: ["md", "sm", "xs"],
    },
  },
};

export default meta;

//COLORS
export const Default: StoryObj<typeof Button> = {
  args: {
    content: "Button",
  },
};

export const Primary: StoryObj<typeof Button> = {
  args: {
    content: "Primary",
    buttonType: "primary",
  },
};

export const Tertiary: StoryObj<typeof Button> = {
  args: {
    content: "Tertiary",
    buttonType: "tertiary",
  },
};

export const Critic: StoryObj<typeof Button> = {
  args: {
    content: "Critic",
    buttonType: "critic",
  },
};

//SIZES
export const SizeXs: StoryObj<typeof Button> = {
  args: {
    content: "Extra Small",
    size: "xs",
  },
};

export const SizeSm: StoryObj<typeof Button> = {
  args: {
    content: "Small",
    size: "sm",
  },
};

export const SizeMd: StoryObj<typeof Button> = {
  args: {
    content: "Medium",
    size: "md",
  },
};

//LOADING
export const Loading: StoryObj<typeof Button> = {
  args: {
    isLoading: true,
  },
};

//ICONS
export const LeftIcon: StoryObj<typeof Button> = {
  args: {
    content: "Left Icon",
    leftIcon: <span>👈</span>,
  },
};

export const RightIcon: StoryObj<typeof Button> = {
  args: {
    content: "Right Icon",
    rightIcon: <span>👉</span>,
  },
};
export const WithIcons: StoryObj<typeof Button> = {
  args: {
    content: "With Icons",
    leftIcon: <span>👈</span>,
    rightIcon: <span>👉</span>,
  },
};
