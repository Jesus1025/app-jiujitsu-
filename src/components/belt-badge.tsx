import { StyleSheet, View } from 'react-native';
import Animated, { FadeIn } from 'react-native-reanimated';

import { ThemedText } from '@/components/themed-text';
import { luminance, withAlpha } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import type { Tables } from '@/types/database';

type BeltBadgeProps = {
  belt: Tables<'belts'> | undefined;
  degree?: number | null;
  showLabel?: boolean;
  width?: number;
  /** Los grados aparecen uno a uno, como cinta que se pega (para la tarjeta principal). */
  animated?: boolean;
  /** Color del texto de la etiqueta (por ejemplo blanco sobre el panel índigo). */
  labelColor?: string;
};

/**
 * Cinturón dibujado: color, franja central (kids), costuras a lo largo y la barra de la
 * punta con los grados como cinta blanca.
 */
export function BeltBadge({
  belt,
  degree = 0,
  showLabel = true,
  width = 120,
  animated,
  labelColor,
}: BeltBadgeProps) {
  if (!belt) {
    return showLabel ? (
      <ThemedText
        type="small"
        themeColor="textSecondary"
        style={labelColor && { color: labelColor }}>
        Sin cinturón registrado
      </ThemedText>
    ) : null;
  }

  const degrees = Math.min(degree ?? 0, belt.max_degrees);

  return (
    <View style={styles.row}>
      <BeltGraphic
        color={belt.color_hex}
        stripe={belt.stripe_color_hex}
        degrees={degrees}
        width={width}
        animated={animated}
        label={`Cinturón ${belt.name}${degrees ? `, ${degrees} grados` : ''}`}
      />
      {showLabel ? (
        <ThemedText type="smallBold" style={labelColor && { color: labelColor }}>
          {belt.name}
          {degrees ? ` · ${degrees}°` : ''}
        </ThemedText>
      ) : null}
    </View>
  );
}

type BeltGraphicProps = {
  color: string;
  stripe?: string | null;
  degrees: number;
  width: number;
  animated?: boolean;
  label: string;
  /** Grosor en puntos (por defecto se calcula según el ancho). */
  thickness?: number;
};

/** Solo el dibujo del cinturón (sin etiqueta). */
export function BeltGraphic({
  color,
  stripe,
  degrees,
  width,
  animated,
  label,
  thickness,
}: BeltGraphicProps) {
  const theme = useTheme();
  // Proporción de cinturón real: los anchos grandes no se vuelven gruesos.
  const height = thickness ?? Math.round(Math.min(Math.max(12, width / 6), 36));
  // La barra es negra salvo en el cinturón negro, que la tiene roja.
  const isBlack = luminance(color) < 0.08;
  const barColor = isBlack ? '#C8243A' : '#121212';
  const tapeWidth = Math.max(2, Math.round(width / 46));
  // Costuras: en un cinturón claro se ven oscuras; en uno oscuro, claras.
  const stitch = luminance(color) > 0.5 ? withAlpha('#000000', 0.09) : withAlpha('#FFFFFF', 0.09);
  const stitchRows = height >= 18 ? [0.25, 0.42, 0.58, 0.75] : [0.33, 0.67];

  return (
    <View
      accessibilityRole="image"
      accessibilityLabel={label}
      style={[
        styles.belt,
        {
          width,
          height,
          borderRadius: Math.max(3, height * 0.18),
          backgroundColor: color,
          borderColor: luminance(color) > 0.85 ? theme.border : 'transparent',
        },
      ]}>
      {stripe ? (
        <View
          style={[styles.stripe, { height: height / 3, top: height / 3, backgroundColor: stripe }]}
        />
      ) : null}
      {stitchRows.map((row) => (
        <View key={row} style={[styles.stitch, { top: height * row, backgroundColor: stitch }]} />
      ))}
      <View style={[styles.sheen, { height: height * 0.45 }]} />
      <View
        style={[
          styles.bar,
          { width: width * 0.28, backgroundColor: barColor, gap: tapeWidth * 1.6 },
        ]}>
        {Array.from({ length: degrees }).map((_, index) =>
          animated ? (
            <Animated.View
              key={index}
              entering={FadeIn.delay(350 + index * 140).duration(260)}
              style={[styles.tape, { width: tapeWidth }]}
            />
          ) : (
            <View key={index} style={[styles.tape, { width: tapeWidth }]} />
          ),
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: 10, flexWrap: 'wrap' },
  belt: {
    borderWidth: StyleSheet.hairlineWidth,
    overflow: 'hidden',
    flexDirection: 'row',
    justifyContent: 'flex-end',
  },
  stripe: { position: 'absolute', left: 0, right: 0 },
  stitch: { position: 'absolute', left: 0, right: 0, height: StyleSheet.hairlineWidth },
  sheen: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    backgroundColor: 'rgba(255, 255, 255, 0.10)',
  },
  bar: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'stretch',
    marginRight: '6%',
  },
  tape: { backgroundColor: '#F7F7F2' },
});
