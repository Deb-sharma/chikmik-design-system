/* Generated from component contracts. Do not edit by hand. */

export type SelectProps = {
  label: string;
  value?: string;
  options: unknown[];
  disabled?: boolean;
};

export const selectProps = ["label","value","options","disabled"] as const;

export type DateRangeProps = {
  label: string;
  start?: string;
  end?: string;
  disabled?: boolean;
};

export const dateRangeProps = ["label","start","end","disabled"] as const;

export type ForecastChartProps = {
  title: string;
  state?: string;
  actuals?: unknown[];
  prediction?: unknown[];
  lower?: unknown[];
  upper?: unknown[];
  errorMessage?: string;
  tableView?: boolean;
};

export const forecastChartProps = ["title","state","actuals","prediction","lower","upper","errorMessage","tableView"] as const;

export type RowProps = {
  children: string[];
};

export const rowProps = ["children"] as const;

export type ColumnProps = {
  children: string[];
};

export const columnProps = ["children"] as const;

export type CardProps = {
  child: string;
};

export const cardProps = ["child"] as const;

export type TextProps = {
  text: string;
};

export const textProps = ["text"] as const;

export type ButtonProps = {
  label: string;
  disabled?: boolean;
};

export const buttonProps = ["label","disabled"] as const;

export type DataTableProps = {
  label: string;
  columns: unknown[];
  rows?: unknown[];
  state?: string;
  errorMessage?: string;
  pageSize?: number;
};

export const dataTableProps = ["label","columns","rows","state","errorMessage","pageSize"] as const;

export type KpiTileProps = {
  label: string;
  value?: string;
  state?: string;
  errorMessage?: string;
};

export const kpiTileProps = ["label","value","state","errorMessage"] as const;

export type AlertProps = {
  status: string;
  message: string;
};

export const alertProps = ["status","message"] as const;

export type CheckboxProps = {
  label: string;
  checked?: boolean;
  disabled?: boolean;
  required?: boolean;
  name?: string;
};

export const checkboxProps = ["label","checked","disabled","required","name"] as const;

export type RadioGroupProps = {
  label: string;
  value?: string;
  options: unknown[];
  disabled?: boolean;
  required?: boolean;
  name?: string;
};

export const radioGroupProps = ["label","value","options","disabled","required","name"] as const;

export type TabsProps = {
  label: string;
  selected?: string;
  tabs: unknown[];
  children: string[];
};

export const tabsProps = ["label","selected","tabs","children"] as const;

export type ModalProps = {
  title: string;
  trigger: string;
  content: string;
};

export const modalProps = ["title","trigger","content"] as const;

export type FormProps = {
  label: string;
  children: string[];
};

export const formProps = ["label","children"] as const;

export type IconProps = {
  name: string;
  label?: string;
  decorative?: boolean;
  size?: string;
};

export const iconProps = ["name","label","decorative","size"] as const;

export type BarChartProps = {
  title: string;
  values?: unknown[];
  state?: string;
  errorMessage?: string;
  tableView?: boolean;
};

export const barChartProps = ["title","values","state","errorMessage","tableView"] as const;

export type DonutChartProps = {
  title: string;
  slices?: unknown[];
  state?: string;
  errorMessage?: string;
  tableView?: boolean;
};

export const donutChartProps = ["title","slices","state","errorMessage","tableView"] as const;
