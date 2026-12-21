import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer
} from "recharts";

import type {
  SavingsBreakdown
} from "../types/analysis";

import {
  formatCurrency
} from "../utils/formatCurrency";

interface Props {
  savings: SavingsBreakdown;
}

export default function SavingsChart({ savings }: Props) {

  const data = [
    {
      name: "Model strategy",
      savings: savings.modelStrategy
    },
    {
      name: "Caching",
      savings: savings.caching
    },
    {
      name: "Batch",
      savings: savings.batch
    },
    {
      name: "Committed",
      savings: savings.committedCapacity
    }
  ];

  return (
    <div className="dashboard-panel">

      <div className="panel-heading">
        <h3>Savings breakdown</h3>

        <p>
          How each optimization contributes to your savings.
        </p>
      </div>

      <div className="chart-container">

        <ResponsiveContainer width="100%" height="100%">

          <BarChart
            data={data}
            margin={{
              top: 15,
              right: 15,
              left: 5,
              bottom: 45
            }}
          >

            <CartesianGrid
              stroke="#263447"
              strokeDasharray="3 3"
              vertical={false}
            />

            <XAxis
              dataKey="name"
              stroke="#9ba8bb"
              tick={{ fill: "#9ba8bb", fontSize: 11 }}
              interval={0}
              angle={-20}
              textAnchor="end"
            />

            <YAxis
              stroke="#9ba8bb"
              tick={{ fill: "#9ba8bb", fontSize: 11 }}
              tickFormatter={(value: number) => `$${value}`}
            />

            <Tooltip
              formatter={(value) =>
                formatCurrency(Number(value ?? 0))
              }
              contentStyle={{
                background: "#101a28",
                border: "1px solid #344356",
                borderRadius: 10,
                color: "#e8edf5"
              }}
            />

            <Bar
              dataKey="savings"
              fill="#50dfc1"
              radius={[6, 6, 0, 0]}
              maxBarSize={70}
            />

          </BarChart>

        </ResponsiveContainer>

      </div>

    </div>
  );
}