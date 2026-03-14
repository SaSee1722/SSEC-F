import React, { useEffect } from 'react';
import { StyleSheet, useWindowDimensions } from 'react-native';
import { Canvas, Rect, LinearGradient, vec, Blur, Group } from '@shopify/react-native-skia';
import Animated, { useSharedValue, useAnimatedStyle, withRepeat, withTiming, withDelay } from 'react-native-reanimated';

export const MeshBackground = () => {
  const { width, height } = useWindowDimensions();

  return (
    <Canvas style={[StyleSheet.absoluteFill, { backgroundColor: '#F8FAFC' }]}>
      <Group>
        {/* Blob 1 */}
        <Rect x={0} y={0} width={width} height={height}>
          <LinearGradient
            start={vec(0, 0)}
            end={vec(width, height)}
            colors={['#EEF2FF', '#E0E7FF', '#F1F5F9']}
          />
        </Rect>
        
        {/* Top Right Blob */}
        <Group>
          <Blur blur={80}>
            <Rect x={width * 0.5} y={-height * 0.1} width={width} height={width} color="#E0E7FF" opacity={0.6} />
          </Blur>
        </Group>

        {/* Bottom Left Blob */}
        <Group>
          <Blur blur={100}>
            <Rect x={-width * 0.3} y={height * 0.6} width={width} height={width} color="#818CF8" opacity={0.15} />
          </Blur>
        </Group>

        {/* Center Accent */}
        <Group>
          <Blur blur={120}>
            <Rect x={width * 0.2} y={height * 0.3} width={width * 0.8} height={width * 0.8} color="#C4B5FD" opacity={0.1} />
          </Blur>
        </Group>
      </Group>
    </Canvas>
  );
};
