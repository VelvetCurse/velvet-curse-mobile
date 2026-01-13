import {API_URL, GOOGLE_WEB_CLIENT_ID} from '@env';
import {
  GoogleSignin,
  User as GoogleUser,
} from '@react-native-google-signin/google-signin';
import {Canvas} from '@shopify/react-native-skia';
import {User} from '@types-shared';
import React, {useEffect, useRef, useState} from 'react';
import {Pressable, StyleSheet, Text, View} from 'react-native';
import {GothicLoginButton} from '../components/GothicLoginButton';
import GothicReel, {ReelHandle} from '../components/GothicReel';
import {SYMBOLS} from '../constants/game';
import {useGameAssets} from '../context/AssetsContext';

interface SpinResponse {
  matrix: string[];
  winAmount: number;
  newBalance: number;
}

export default function GameScreen() {
  const assets = useGameAssets();

  const [user, setUser] = useState<(GoogleUser & User) | null>(null);
  const [loading, setLoading] = useState(false);
  const [balance, setBalance] = useState(10000); // Saldo inicial fictício
  const reels = [
    useRef<ReelHandle>(null),
    useRef<ReelHandle>(null),
    useRef<ReelHandle>(null),
  ];

  useEffect(() => {
    GoogleSignin.configure({
      webClientId: GOOGLE_WEB_CLIENT_ID,
      offlineAccess: true,
    });
  }, []);

  const signIn = async () => {
    setLoading(true);
    try {
      await GoogleSignin.hasPlayServices();
      const userInfo = await GoogleSignin.signIn();

      if (userInfo.type === 'success') {
        // Chamada ao teu backend de auth
        const response = await fetch(`${API_URL}/auth/google`, {
          method: 'POST',
          headers: {'Content-Type': 'application/json'},
          body: JSON.stringify({idToken: userInfo.data.idToken}),
        });

        const dbUser: User = await response.json();
        setBalance(dbUser.balance);
        setUser({...userInfo.data, ...dbUser});
      } else {
        console.log('Usuário desistiu do pacto.');
      }
    } catch (error) {
      console.error('Erro no login:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSpin = async () => {
    if (!user) {
      return;
    }

    try {
      // Manda todos girarem infinitamente
      reels.forEach(r => r.current?.start());

      // Chama a API enquanto a animação roda
      const response = await fetch(`${API_URL}/spin`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${user.idToken}`,
        },
        body: JSON.stringify({betAmount: 100}),
      });

      const data: SpinResponse = await response.json();

      // Se a API respondeu, manda parar nos índices corretos
      if (data.matrix) {
        data.matrix.forEach((symbolChar: string, i: number) => {
          const symbolIndex = SYMBOLS.findIndex(s => s.char === symbolChar);
          reels[i].current?.stop(symbolIndex);
        });
      }

      // Aguarda a animação terminar para atualizar o saldo na UI
      setTimeout(() => {
        setBalance(data.newBalance);
        if (data.winAmount > 0) {
          // TODO: Trigger de efeito de vitória aqui!
          console.log('VOCÊ GANHOU:', data.winAmount);
        }
      }, 2000); // Tempo aproximado do fim da animação do último reel
    } catch (e) {
      console.error('Erro no giro:', e);
      // Se der erro, para tudo no zero para não ficar girando pra sempre
      reels.forEach(r => r.current?.stop(0));
    }
  };

  if (!user) {
    return (
      <View style={styles.container}>
        <Text style={styles.title}>VELVET CURSE</Text>
        <GothicLoginButton onPress={signIn} loading={loading} />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.balanceText}>‿̩͙⊱༒︎༻{balance}༺༒︎⊰‿̩͙</Text>
      </View>

      <View style={styles.slotContainer}>
        <Canvas style={styles.canvas}>
          <GothicReel ref={reels[0]} index={0} x={0} assets={assets} />
          <GothicReel ref={reels[1]} index={1} x={100} assets={assets} />
          <GothicReel ref={reels[2]} index={2} x={200} assets={assets} />
        </Canvas>
      </View>

      <Pressable style={styles.button} onPress={handleSpin}>
        <Text style={styles.buttonText}>GIRAR</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0d0d0d',
    justifyContent: 'center',
    alignItems: 'center',
  },
  header: {
    position: 'absolute',
    top: 60,
    padding: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#4A0000',
  },
  title: {
    color: '#4A0000',
    fontSize: 40,
    fontFamily: 'serif',
    marginBottom: 50,
    letterSpacing: 5,
  },
  balanceText: {
    color: '#D4AF37',
    fontSize: 24,
    height: 53,
    marginBottom: 8,
    fontFamily: 'Cinzel-Bold',
    letterSpacing: 1,
  },
  slotContainer: {
    flexDirection: 'row',
    height: 300,
    width: 300,
    backgroundColor: '#1a1a1a',
    borderWidth: 3,
    borderColor: '#4A0000',
    overflow: 'hidden',
    // Sombra para dar profundidade
    elevation: 10,
    shadowColor: '#f00',
    shadowOpacity: 0.5,
    shadowRadius: 20,
  },
  canvas: {
    flex: 1,
  },
  button: {
    marginTop: 50,
    paddingVertical: 15,
    paddingHorizontal: 60,
    backgroundColor: '#4A0000',
    borderRadius: 2,
    borderWidth: 1,
    borderColor: '#7a0000',
  },
  buttonText: {
    color: '#fff',
    fontSize: 22,
    fontWeight: 'bold',
    letterSpacing: 4,
  },
});
