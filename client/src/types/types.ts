import type { ChangeEvent } from "react";

export type Children = {
  children: React.ReactNode;
};

export interface IButtonProps {
  text: string;
  onClick?: () => void;
}
export interface IInputProps {
  type?: "text" | "number" | "date";
  value: string;
  onChange: (e: ChangeEvent<HTMLInputElement>) => void;
  placeholder?: string;
}
