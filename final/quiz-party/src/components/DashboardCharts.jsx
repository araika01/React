import { useMemo } from "react";
import { useNavigate } from "react-router-dom";

import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  PieChart,
  Pie,
  Cell,
  Legend,
} from "recharts";

import {
  getCategoryStats,
  getDifficultyStats,
} from "../utils/dashboardStats";

const COLORS = [
  "#9165c5",
  "#c2a5e5",
  "#e9ddfb",
];

export default function DashboardCharts({
  attempts,
}) {
  const navigate = useNavigate();

  const categoryData = useMemo(
    () => getCategoryStats(attempts),
    [attempts]
  );

  const difficultyData = useMemo(
    () =>
      getDifficultyStats(attempts).filter(
        (item) => item.value > 0
      ),
    [attempts]
  );

  return (
    <div className="dashboard-charts">
      <section className="chart-card">
        <h2>Accuracy by Category</h2>

        <p>
          Select a category to explore questions.
        </p>

        {categoryData.length === 0 ? (
          <div className="chart-empty">
            Complete a quiz to see your statistics.
          </div>
        ) : (
          <ResponsiveContainer
            width="100%"
            height={300}
          >
            <BarChart
              data={categoryData}
              margin={{
                top: 15,
                right: 10,
                left: -20,
                bottom: 35,
              }}
            >
              <CartesianGrid
                strokeDasharray="3 3"
                vertical={false}
              />

              <XAxis
                dataKey="category"
                fontSize={10}
                interval={0}
                angle={-20}
                textAnchor="end"
              />

              <YAxis
                domain={[0, 100]}
                fontSize={12}
                tickFormatter={(value) =>
                  `${value}%`
                }
              />

              <Tooltip
                formatter={(value) => [
                  `${value}%`,
                  "Accuracy",
                ]}
              />

              <Bar
                dataKey="accuracy"
                fill="#9165c5"
                radius={[6, 6, 0, 0]}
                cursor="pointer"
                onClick={(data) => {
                  const category =
                    data.payload?.category;

                  if (category) {
                    navigate(
                      `/questions?category=${encodeURIComponent(category)}`
                    );
                  }
                }}
              />
            </BarChart>
          </ResponsiveContainer>
        )}
      </section>

      <section className="chart-card">
        <h2>Questions by Difficulty</h2>

        <p>
          Distribution of answered questions.
        </p>

        {difficultyData.length === 0 ? (
          <div className="chart-empty">
            No answered questions yet.
          </div>
        ) : (
          <ResponsiveContainer
            width="100%"
            height={300}
          >
            <PieChart>
              <Pie
                data={difficultyData}
                dataKey="value"
                nameKey="name"
                innerRadius={60}
                outerRadius={95}
                paddingAngle={3}
                cursor="pointer"
                onClick={(data) => {
                  const difficulty =
                    data.name ||
                    data.payload?.name;

                  if (difficulty) {
                    navigate(
                      `/questions?difficulty=${encodeURIComponent(difficulty)}`
                    );
                  }
                }}
              >
                {difficultyData.map((item) => (
                  <Cell
                    key={item.name}
                    fill={
                      COLORS[
                        ["Easy", "Medium", "Hard"]
                          .indexOf(item.name)
                      ]
                    }
                  />
                ))}
              </Pie>

              <Tooltip />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        )}
      </section>
    </div>
  );
}