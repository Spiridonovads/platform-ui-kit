import type { Meta, StoryObj } from "@storybook/react-vite";
import Calendar from "./Calendar";

const meta: Meta<typeof Calendar> = {
  component: Calendar,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
  },
};

export const Default: StoryObj<typeof Calendar> = {};
export default meta;
