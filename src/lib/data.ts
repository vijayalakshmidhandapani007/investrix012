import { TrendingUp, TrendingDown } from "lucide-react";

export const transactions = [
  { id: "1", date: "2024-07-15", description: "Spotify Subscription", category: "Entertainment", amount: -9.99, type: "expense" },
  { id: "2", date: "2024-07-14", description: "Freelance Project", category: "Income", amount: 1200.00, type: "income" },
  { id: "3", date: "2024-07-14", description: "Groceries", category: "Food", amount: -75.43, type: "expense" },
  { id: "4", date: "2024-07-13", description: "Gas", category: "Transport", amount: -40.00, type: "expense" },
  { id: "5", date: "2024-07-12", description: "Salary", category: "Income", amount: 2500.00, type: "income" },
  { id: "6", date: "2024-07-11", description: "Dinner with friends", category: "Social", amount: -56.80, type: "expense" },
  { id: "7", date: "2024-07-10", description: "Student Loan Payment", category: "Loans", amount: -250.00, type: "expense" },
  { id: "8", date: "2024-07-09", description: "Scholarship Grant", category: "Income", amount: 500.00, type: "income" },
];

export const goals = [
  { id: "g1", name: "New Laptop", target: 1500, current: 750, deadline: "2024-12-31" },
  { id: "g2", name: "Vacation to Japan", target: 4000, current: 1200, deadline: "2025-06-30" },
  { id: "g3", name: "House Down Payment", target: 50000, current: 15000, deadline: "2028-12-31" },
];

export const stockWatchlist = [
    { ticker: 'AAPL', name: 'Apple Inc.', price: 198.54, change: '+1.25 (0.63%)', icon: TrendingUp, color: 'text-emerald-500' },
    { ticker: 'GOOGL', name: 'Alphabet Inc.', price: 155.70, change: '-0.45 (0.29%)', icon: TrendingDown, color: 'text-red-500' },
    { ticker: 'TSLA', name: 'Tesla, Inc.', price: 245.34, change: '+5.10 (2.12%)', icon: TrendingUp, color: 'text-emerald-500' },
    { ticker: 'AMZN', name: 'Amazon.com, Inc.', price: 134.30, change: '-1.12 (0.83%)', icon: TrendingDown, color: 'text-red-500' },
];

export const stockChartData = [
    { date: "Jan", value: 150 },
    { date: "Feb", value: 160 },
    { date: "Mar", value: 155 },
    { date: "Apr", value: 170 },
    { date: "May", value: 180 },
    { date: "Jun", value: 175 },
    { date: "Jul", value: 190 },
];

export const professionalBreakdown = [
    { name: 'Base Salary', value: 5000, fill: 'var(--color-chart-1)' },
    { name: 'Bonus', value: 1000, fill: 'var(--color-chart-2)' },
    { name: 'Overtime', value: 500, fill: 'var(--color-chart-3)' },
];

export const freelancerIncome = [
    { client: 'Client A', value: 2500, fill: 'var(--color-chart-1)' },
    { client: 'Client B', value: 1800, fill: 'var(--color-chart-2)' },
    { client: 'Client C', value: 3200, fill: 'var(--color-chart-3)' },
    { client: 'Client D', value: 900, fill: 'var(--color-chart-4)' },
];

export const studentSavingsData = [
    { month: 'Jan', saved: 50 },
    { month: 'Feb', saved: 75 },
    { month: 'Mar', saved: 60 },
    { month: 'Apr', saved: 90 },
    { month: 'May', saved: 120 },
    { month: 'Jun', saved: 110 },
];
