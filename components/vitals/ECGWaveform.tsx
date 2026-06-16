import { useEffect } from 'react';
import { View } from 'react-native';
import Svg, { Path } from 'react-native-svg';
import Animated, {
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withTiming,
} from 'react-native-reanimated';

const BEAT_WIDTH = 72;

function createBeatPath(offsetX: number): string {
  const x = (v: number) => v + offsetX;
  return [
    `M${x(0)} 20`,
    `H${x(14)}`,
    `L${x(16)} 18`,
    `L${x(18)} 20`,
    `H${x(22)}`,
    `L${x(24)} 6`,
    `L${x(26)} 34`,
    `L${x(28)} 14`,
    `L${x(30)} 20`,
    `H${x(36)}`,
    `L${x(38)} 17`,
    `L${x(42)} 20`,
    `H${x(BEAT_WIDTH)}`,
  ].join(' ');
}

const TILED_PATH = [0, BEAT_WIDTH, BEAT_WIDTH * 2, BEAT_WIDTH * 3]
  .map(createBeatPath)
  .join(' ');

const SVG_WIDTH = BEAT_WIDTH * 4;
const SVG_HEIGHT = 40;

interface ECGWaveformProps {
  color?: string;
  height?: number;
  backgroundColor?: string;
  showGrid?: boolean;
  cycleDuration?: number;
}

export function ECGWaveform({
  color = '#27AE60',
  height = 48,
  backgroundColor = 'rgba(39, 174, 96, 0.06)',
  showGrid = true,
  cycleDuration = 1400,
}: ECGWaveformProps) {
  const translateX = useSharedValue(0);

  useEffect(() => {
    translateX.value = withRepeat(
      withTiming(-BEAT_WIDTH, {
        duration: cycleDuration,
        easing: Easing.linear,
      }),
      -1,
      false,
    );
  }, [cycleDuration, translateX]);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: translateX.value }],
  }));

  return (
    <View
      style={{
        height,
        borderRadius: 10,
        overflow: 'hidden',
        backgroundColor,
        borderWidth: 1,
        borderColor: `${color}22`,
      }}
    >
      {showGrid &&
        [0.25, 0.5, 0.75].map((pos) => (
          <View
            key={pos}
            style={{
              position: 'absolute',
              left: 0,
              right: 0,
              top: `${pos * 100}%`,
              height: 1,
              backgroundColor: `${color}14`,
            }}
          />
        ))}

      <View style={{ flex: 1, justifyContent: 'center', overflow: 'hidden' }}>
        <Animated.View style={[{ flexDirection: 'row', width: SVG_WIDTH * 2 }, animatedStyle]}>
          {[0, 1].map((copy) => (
            <Svg
              key={copy}
              width={SVG_WIDTH}
              height={SVG_HEIGHT}
              viewBox={`0 0 ${SVG_WIDTH} ${SVG_HEIGHT}`}
            >
              <Path
                d={TILED_PATH}
                stroke={color}
                strokeWidth={2}
                fill="none"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </Svg>
          ))}
        </Animated.View>
      </View>

      <View
        style={{
          position: 'absolute',
          right: 8,
          top: 6,
          width: 6,
          height: 6,
          borderRadius: 3,
          backgroundColor: color,
        }}
      />
    </View>
  );
}
