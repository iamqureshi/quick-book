import { format } from "date-fns";

export const formatCurrency = (amount: number) => {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);
};

export const formatDate = (dateValue: string | number | Date) => {
  return format(new Date(dateValue), "dd MMM yyyy");
};

export const formatTime = (dateValue: string | number | Date) => {
  return format(new Date(dateValue), "hh:mm a");
};
