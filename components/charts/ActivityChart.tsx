import { View } from 'react-native';
import { CartesianChart, Bar } from 'victory-native';

import { Text } from '@/components/ui';
import { useTheme } from '@/hooks/useTheme';
import { chartDefaults } from '@/theme/chartStyles';
import type { ChartDataPoint } from '@/types/analytics';

interface ActivityChartProps {
  data: ChartDataPoint[];
  title?: string;
  subtitle?: string;
  height?: number;
}

export function ActivityChart({
  data,
  title = 'Weekly Activity',
  subtitle,
  height = 200,
}: ActivityChartProps) {
  const { colors, tokens } = useTheme();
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
          domainPadding={chartDefaults.padding}
          axisOptions={{
            tickCount: { x: data.length, y: 5 },
            labelColor: chartColors.label,
            lineColor: chartColors.grid,
          }}
        >
          {({ points, chartBounds }) => (
            <Bar
              points={points.y}
              chartBounds={chartBounds}
              color={chartColors.bar}
              roundedCorners={{
                topLeft: chartDefaults.barRadius,
                topRight: chartDefaults.barRadius,
              }}
            />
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
