/* Generated from component contracts. Do not edit by hand. */

export type SelectProps = {
  label: string;
  value?: string;
  options: Array<{ value: string; label: string }>;
  name?: string;
  required?: boolean;
  disabled?: boolean;
};

export const selectProps = ["label","value","options","name","required","disabled"] as const;

export type TextFieldProps = {
  label: string;
  value?: string;
  name?: string;
  type?: string;
  placeholder?: string;
  required?: boolean;
  disabled?: boolean;
};

export const textFieldProps = ["label","value","name","type","placeholder","required","disabled"] as const;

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
  actuals?: Array<{ x: string; y: number }>;
  prediction?: Array<{ x: string; y: number }>;
  lower?: Array<{ x: string; y: number }>;
  upper?: Array<{ x: string; y: number }>;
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
  type?: string;
  disabled?: boolean;
};

export const buttonProps = ["label","type","disabled"] as const;

export type DataTableProps = {
  label: string;
  columns: Array<{ key: string; label: string }>;
  rows?: Array<Record<string, string | number | boolean>>;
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
  options: Array<{ value: string; label: string }>;
  disabled?: boolean;
  required?: boolean;
  name?: string;
};

export const radioGroupProps = ["label","value","options","disabled","required","name"] as const;

export type TabsProps = {
  label: string;
  selected?: string;
  tabs: Array<{ id: string; label: string }>;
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
  values?: Array<{ x: string; y: number }>;
  state?: string;
  errorMessage?: string;
  tableView?: boolean;
};

export const barChartProps = ["title","values","state","errorMessage","tableView"] as const;

export type DonutChartProps = {
  title: string;
  slices?: Array<{ label: string; value: number }>;
  state?: string;
  errorMessage?: string;
  tableView?: boolean;
};

export const donutChartProps = ["title","slices","state","errorMessage","tableView"] as const;
