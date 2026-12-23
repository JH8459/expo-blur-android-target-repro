import { BlurTargetView, BlurView } from 'expo-blur';
import { type ComponentRef, useRef, useState } from 'react';
import { Button, StyleSheet, Text, View } from 'react-native';

export default function App() {
  const targetRef = useRef<ComponentRef<typeof View>>(null);
  const [intensity, setIntensity] = useState(60);

  return (
    <View style={styles.container}>
      <BlurTargetView ref={targetRef} style={styles.target}>
        {Array.from({ length: 14 }, (_, i) => (
          <Text key={i} style={styles.text}>
            Line {i + 1} behind the blur
          </Text>
        ))}
      </BlurTargetView>

      {/* Covers the top half. The text under it should be blurred. */}
      <BlurView
        blurMethod="dimezisBlurViewSdk31Plus"
        blurTarget={targetRef}
        intensity={intensity}
        style={styles.blur}
      />

      <View style={styles.button}>
        <Button
          title={`intensity: ${intensity} (tap to change)`}
          onPress={() => setIntensity((value) => (value === 60 ? 59 : 60))}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  target: { ...StyleSheet.absoluteFill, backgroundColor: '#fff', paddingTop: 60 },
  text: { fontSize: 28, lineHeight: 48, marginLeft: 24 },
  blur: { position: 'absolute', top: 0, left: 0, right: 0, height: '50%' },
  button: { position: 'absolute', bottom: 60, left: 24, right: 24 },
});
