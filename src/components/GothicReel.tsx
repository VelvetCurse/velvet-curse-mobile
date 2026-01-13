import {Blur, Group, Image, SkImage} from '@shopify/react-native-skia';
import React, {forwardRef, useImperativeHandle} from 'react';
import {
  Easing,
  cancelAnimation,
  useDerivedValue,
  useSharedValue,
  withRepeat,
  withSpring,
  withTiming,
} from 'react-native-reanimated';
import {SYMBOLS, SYMBOL_SIZE} from '../constants/game';

const ICON_SIZE = 60;
const REEL_WIDTH = SYMBOL_SIZE;

export interface ReelHandle {
  start: () => void;
  stop: (resultIndex: number) => void;
}

interface GothicReelProps {
  index: number;
  assets: Record<(typeof SYMBOLS)[number]['id'], SkImage>;
  x: number;
}

const GothicReel = forwardRef<ReelHandle, GothicReelProps>((props, ref) => {
  const translateY = useSharedValue(0);
  const isSpinning = useSharedValue(false);

  // O "Borrão" depende se está girando ou não
  // Quando gira, aplica um desfoque vertical (Sigma X=0, Sigma Y=10)
  const blurSigma = useDerivedValue(() => {
    return isSpinning.value ? {x: 0, y: 10} : {x: 0, y: 0};
  });

  const transform = useDerivedValue(() => [
    {translateX: props.x},
    {translateY: translateY.value},
  ]);

  // Triplica os símbolos para criar o efeito de loop infinito visual
  const displaySymbols = [...SYMBOLS, ...SYMBOLS, ...SYMBOLS];

  useImperativeHandle(ref, () => ({
    start: () => {
      isSpinning.value = true;
      // Giro rápido infinito
      translateY.value = withRepeat(
        withTiming(-SYMBOLS.length * SYMBOL_SIZE, {
          duration: 350, // Um pouco mais rápido para o blur brilhar
          easing: Easing.inOut(Easing.ease),
        }),
        -1,
        false
      );
    },
    stop: (resultIndex: number) => {
      // O delay baseia-se no índice para parar em cascata (efeito visual)
      setTimeout(() => {
        isSpinning.value = false; // Desliga o blur para a parada nítida
        cancelAnimation(translateY);

        // Calcula a posição final baseada no índice do símbolo sorteado
        const finalPosition = -(resultIndex * SYMBOL_SIZE);

        // Efeito de mola ao parar ("Bump")
        translateY.value = withSpring(finalPosition, {
          damping: 18,
          stiffness: 120,
          mass: 1.5,
        });
      }, props.index * 300);
    },
  }));

  const centerOffset = (REEL_WIDTH - ICON_SIZE) / 2;

  return (
    <Group transform={transform}>
      {/* O filtro Blur é aplicado a todo o grupo de símbolos durante o giro */}
      <Blur blur={blurSigma} />
      {displaySymbols.map((symbol, i) => {
        const img = props.assets[symbol.id];
        if (!img) {
          return null;
        }

        return (
          <Group
            key={`${symbol.id}-${i}`}
            transform={[{translateY: i * SYMBOL_SIZE}]}>
            <Image
              image={img}
              x={centerOffset}
              y={centerOffset}
              width={ICON_SIZE}
              height={ICON_SIZE}
              fit="contain" // Garante que o emoji não estique
            />
          </Group>
        );
      })}
    </Group>
  );
});

export default GothicReel;
