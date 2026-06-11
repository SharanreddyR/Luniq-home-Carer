import { View } from 'react-native';
import { CartesianChart, Line, Area } from 'victory-native';

import { Text } from '@/components/ui';
import { useTheme } from '@/hooks/useTheme';
import { chartDefaults } from '@/theme/chartStyles';
import type { ChartDataPoint } from '@/types/analytics';

interface HealthChartProps {
  data: ChartDataPoint[];
  title?: string;
  subtitle?: string;
  height?: number;
}

export function HealthChart({
  data,
  title = 'Care Hours Trend',
  subtitle,
  height = 180,
}: HealthChartProps) {
  const { tokens } = useTheme();
  const chartColors = tokens.charts.palette;

  const chartData = data.map((point, index) => ({
    x: index,
    y: point.y,
    label: String(point.x),
  }));

  return (
    <View>
      {title && (
        <View className="mb-4">
          <Text variant="h4">{title}</Text>
          {subtitle && (
            <Text variant="caption" color="muted" className="mt-1">
              {subtitle}
            </Text>
          )}
        </View>
      )}
      <View style={{ height }}>
        <CartesianChart
          data={chartData}
          xKey="x"
          yKeys={['y']}
          domainPadding={{ left: 16, right: 16, top: 24 }}
          axisOptions={{
            tickCount: { x: data.length, y: 4 },
            labelColor: chartColors.label,
            lineColor: chartColors.grid,
          }}
        >
          {({ points, chartBounds }) => (
            <>
              <Area
                points={points.y}
                y0={chartBounds.bottom}
                color={chartColors.area}
                curveType="natural"
              />
              <Line
                points={points.y}
                color={chartColors.line}
                strokeWidth={chartDefaults.lineWidth}
                curveType="natural"
              />
            </>
          )}
        </CartesianChart>
      </View>
      <View className="mt-3 flex-row justify-between px-1">
        {data.map((point) => (
          <Text key={String(point.x)} variant="caption" color="muted">
            {String(point.x)}
          </Text>
        ))}
      </View>
    </View>
  );
}
