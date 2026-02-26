"use client";

import { Box, Text } from "@chakra-ui/react";
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";

export interface CaseTimeChartPoint {
  date: string;
  value: number;
}

interface CaseTimeChartProps {
  data: CaseTimeChartPoint[];
  title?: string;
  height?: number;
}

export function CaseTimeChart({
  data,
  title,
  height = 300,
}: CaseTimeChartProps) {
  return (
    <Box w="100%" bg="gray.700" p={3} borderRadius="md">
      {title && (
        <Text mb={3} fontSize="lg" fontWeight="medium" color="white">
          {title}
        </Text>
      )}

      <Box w="100%" h={`${height}px`}>
        <ResponsiveContainer width="100%" height="100%">
          <LineChart
            data={data}
            margin={{ top: 10, right: 20, left: 0, bottom: 10 }}
          >
            <CartesianGrid stroke="#555" strokeDasharray="3 3" />
            <XAxis
              dataKey="date"
              tick={{ fontSize: 12, fill: "#fff" }}
              tickLine={{ stroke: "#888" }}
              axisLine={{ stroke: "#888" }}
            />
            <YAxis
              allowDecimals={false}
              tick={{ fill: "#fff", fontSize: 12 }}
              axisLine={{ stroke: "#888" }}
              tickLine={{ stroke: "#888" }}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: "#2d3748",
                borderRadius: "6px",
                border: "none",
              }}
              itemStyle={{ color: "#fff" }}
              labelStyle={{ color: "#fff" }}
              formatter={(value: number | undefined) => [
                `${value ?? 0}`,
                "кол-во",
              ]}
            />
            <Line
              type="monotone"
              dataKey="value"
              stroke="#8dfb98"
              strokeWidth={2}
              dot={false}
            />
          </LineChart>
        </ResponsiveContainer>
      </Box>
    </Box>
  );
}
