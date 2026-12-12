"use client";

import { useId } from "react";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import type { AnalyticsPoint } from "@/types/marketplace";
import { PKR_RATE, currency } from "@/lib/utils";
import styles from "./Charts.module.css";

const compact = (value: number) =>
  new Intl.NumberFormat("en-US", { notation: "compact", maximumFractionDigits: 1 }).format(value);

const pkrCompact = (value: number) =>
  new Intl.NumberFormat("en-PK", { notation: "compact", maximumFractionDigits: 1 }).format(value * PKR_RATE);

interface TooltipEntry {
  name?: string | number;
  value?: string | number;
  color?: string;
  dataKey?: string | number;
}

function ChartTooltip({
  active,
  payload,
  label,
  money = false,
}: {
  active?: boolean;
  payload?: TooltipEntry[];
  label?: string | number;
  money?: boolean;
}) {
  if (!active || !payload?.length) return null;
  return (
    <div className={styles.tooltip}>
      {label !== undefined ? <span className={styles.tooltipLabel}>{label}</span> : null}
      {payload.map((entry, index) => (
        <span key={index} className={styles.tooltipRow}>
          <span className={styles.dot} style={{ background: entry.color }} />
          <span className={styles.tooltipName}>{entry.name ?? (entry.dataKey === "orders" ? "Orders" : entry.dataKey === "visitors" ? "Visitors" : "Revenue")}</span>
          <strong>
            {typeof entry.value === "number"
              ? money
                ? currency(entry.value, true)
                : compact(entry.value)
              : entry.value}
          </strong>
        </span>
      ))}
    </div>
  );
}

export function RevenueAreaChart({ data, height = 250, showVisitors = false }: { data: AnalyticsPoint[]; height?: number; showVisitors?: boolean }) {
  const id = useId().replace(/:/g, "");
  return (
    <div className={styles.chart} style={{ height }}>
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data} margin={{ top: 8, right: 4, left: -20, bottom: 0 }}>
          <defs>
            <linearGradient id={`rev-${id}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="4%" stopColor="var(--chart-1)" stopOpacity={0.32} />
              <stop offset="96%" stopColor="var(--chart-1)" stopOpacity={0} />
            </linearGradient>
            <linearGradient id={`vis-${id}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="4%" stopColor="var(--chart-2)" stopOpacity={0.22} />
              <stop offset="96%" stopColor="var(--chart-2)" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 4" stroke="var(--chart-grid)" vertical={false} />
          <XAxis dataKey="label" tick={{ fontSize: 8, fill: "var(--text-muted)" }} axisLine={false} tickLine={false} interval="preserveStartEnd" />
          <YAxis tick={{ fontSize: 8, fill: "var(--text-muted)" }} axisLine={false} tickLine={false} tickFormatter={(value: number) => pkrCompact(value)} />
          <Tooltip content={<ChartTooltip money />} cursor={{ stroke: "var(--border-strong)", strokeDasharray: "3 3" }} />
          <Area type="monotone" dataKey="revenue" stroke="var(--chart-1)" strokeWidth={2} fill={`url(#rev-${id})`} activeDot={{ r: 4, strokeWidth: 0 }} />
          {showVisitors ? <Area type="monotone" dataKey="visitors" stroke="var(--chart-2)" strokeWidth={1.5} fill={`url(#vis-${id})`} /> : null}
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}

export function OrdersDonut({
  data,
  height = 220,
}: {
  data: Array<{ name: string; value: number; color: string }>;
  height?: number;
}) {
  return (
    <div className={styles.chart} style={{ height }}>
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie data={data} dataKey="value" nameKey="name" innerRadius="58%" outerRadius="86%" paddingAngle={2} stroke="none">
            {data.map((entry) => (
              <Cell key={entry.name} fill={entry.color} />
            ))}
          </Pie>
          <Tooltip content={<ChartTooltip />} />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}

export function CategoryBars({
  data,
  height = 220,
  dataKey = "revenue",
}: {
  data: Array<Record<string, string | number>>;
  height?: number;
  dataKey?: string;
}) {
  return (
    <div className={styles.chart} style={{ height }}>
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} margin={{ top: 8, right: 0, left: -28, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 4" stroke="var(--chart-grid)" vertical={false} />
          <XAxis dataKey="category" tick={{ fontSize: 8, fill: "var(--text-muted)" }} axisLine={false} tickLine={false} interval={0} />
          <YAxis tick={{ fontSize: 8, fill: "var(--text-muted)" }} axisLine={false} tickLine={false} tickFormatter={(value: number) => pkrCompact(value)} />
          <Tooltip content={<ChartTooltip money />} cursor={{ fill: "var(--surface-2)" }} />
          <Bar dataKey={dataKey} fill="var(--chart-2)" radius={[3, 3, 0, 0]} maxBarSize={38} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

export function MiniRevenueBars({ data, height = 60 }: { data: AnalyticsPoint[]; height?: number }) {
  return (
    <div className={styles.chart} style={{ height }}>
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data}>
          <Bar dataKey="orders" fill="var(--chart-1)" radius={[2, 2, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
