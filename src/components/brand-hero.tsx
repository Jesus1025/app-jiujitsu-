import type { ReactNode } from 'react';
import { StyleSheet, useWindowDimensions, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { BeltGraphic } from '@/components/belt-badge';
import { ThemedText } from '@/components/themed-text';
import { Colors, MaxContentWidth, Radius, Spacing } from '@/constants/theme';

type BrandHeroProps = {
  title: string;
  subtitle?: string;
  children?: ReactNode;
};

/**
 * Panel índigo de ancho completo para las pantallas de entrada: un cinturón negro
 * con sus grados cruza el panel por detrás del título.
 */
export function BrandHero({ title, subtitle, children }: BrandHeroProps) {
  const insets = useSafeAreaInsets();
  const { width } = useWindowDimensions();
  const beltWidth = Math.max(width * 1.25, 520);

  return (
    <View style={[styles.hero, { paddingTop: insets.top + Spacing.six }]}>
      <View
        pointerEvents="none"
        style={[
          styles.belt,
          {
            width: beltWidth,
            // La barra con los grados queda dentro de la pantalla, a la derecha.
            left: Math.min(width, 600) - 24 - beltWidth * 0.94,
            top: insets.top + 56,
          },
        ]}
        importantForAccessibility="no-hide-descendants"
        accessibilityElementsHidden>
        <BeltGraphic
          color="#141414"
          degrees={4}
          width={beltWidth}
          thickness={64}
          animated
          label=""
        />
      </View>
      <View style={styles.content}>
        <ThemedText type="display" style={styles.title}>
          {title}
        </ThemedText>
        {subtitle ? <ThemedText style={styles.subtitle}>{subtitle}</ThemedText> : null}
        {children}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  hero: {
    backgroundColor: Colors.light.ink,
    borderBottomLeftRadius: Radius.hero + 4,
    borderBottomRightRadius: Radius.hero + 4,
    paddingBottom: Spacing.five,
    overflow: 'hidden',
  },
  belt: {
    position: 'absolute',
    transform: [{ rotate: '-9deg' }],
    opacity: 0.9,
  },
  content: {
    width: '100%',
    maxWidth: MaxContentWidth,
    alignSelf: 'center',
    paddingHorizontal: Spacing.four,
    paddingTop: 150,
    gap: Spacing.two,
  },
  title: { color: Colors.light.onInk, fontSize: 52, lineHeight: 52 },
  subtitle: { color: Colors.light.onInkSecondary, fontSize: 17, lineHeight: 24, maxWidth: 340 },
});
