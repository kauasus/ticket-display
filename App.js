import React, { useEffect, useState, useRef } from 'react';
import { View, StyleSheet, StatusBar, TouchableOpacity, Text, Dimensions } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';

import TicketBoard from './components/TicketBoard';
import CallList from './components/CallList';
import VideoLoop from './components/VideoLoop';

import AsyncStorage from '@react-native-async-storage/async-storage';
import mockApi from './api/mockApi';
import colors from './theme/colors';
import fonts from './theme/fonts';

const { width: SCREEN_W } = Dimensions.get('window');

export default function App() {
  const [current, setCurrent] = useState({ code: 'N786', desk: 'GUICHÊ 2' });
  const [lastCalls, setLastCalls] = useState([]);
  const intervalRef = useRef(null);

  useEffect(() => {
    (async () => {
      try {
        const saved = await AsyncStorage.getItem('@ticket_state');
        if (saved) {
          const obj = JSON.parse(saved);
          if (obj.current) setCurrent(obj.current);
          if (obj.lastCalls) setLastCalls(obj.lastCalls);
        }
      } catch (e) {
        console.warn('Erro ao ler AsyncStorage', e);
      }
    })();
  }, []);

  useEffect(() => {
    (async () => {
      try {
        await AsyncStorage.setItem('@ticket_state', JSON.stringify({ current, lastCalls }));
      } catch (e) {
        console.warn('Erro ao gravar AsyncStorage', e);
      }
    })();
  }, [current, lastCalls]);

  function handleNewCall(newCall) {
    setCurrent(newCall);
    setLastCalls(prev => [newCall, ...prev].slice(0, 10));
  }

  function simulateNext() {
    const lastNumber = parseInt((current.code || 'N0').replace(/\D/g, ''), 10) || 0;
    const next = lastNumber + 1;
    const newCall = { code: `N${next}`, desk: `GUICHÊ ${Math.floor(Math.random() * 4) + 1}` };
    handleNewCall(newCall);
  }

  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.safe}>
        <StatusBar barStyle="dark-content" backgroundColor={colors.background} />
        <View style={styles.container}>
          <View style={styles.leftPane}>
            <VideoLoop source={{ uri: 'https://www.w3schools.com/html/mov_bbb.mp4' }} />
            <View style={styles.addressBox}>
              <Text style={styles.addressText}>Rua Jatobás, 375 - Praça da Gloria - Contagem</Text>
              <Text style={styles.phoneText}>Agendamentos: (31) 99810-4547</Text>
            </View>
          </View>

          <View style={styles.centerPane}>
            <TicketBoard current={current} />
          </View>

          <View style={styles.rightPane}>
            <Text style={styles.rightTitle}>ÚLTIMAS CHAMADAS</Text>
            <CallList calls={lastCalls} />
          </View>
        </View>

        <View style={styles.controls}>
          <TouchableOpacity style={styles.button} onPress={simulateNext}>
            <Text style={styles.buttonText}>Simular Próxima Chamada</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.button, { backgroundColor: colors.textLight }]}
            onPress={async () => {
              await AsyncStorage.removeItem('@ticket_state');
              setCurrent({ code: 'N786', desk: 'GUICHÊ 2' });
              setLastCalls([]);
            }}
          >
            <Text style={[styles.buttonText, { color: colors.textDark }]}>Resetar</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: colors.background,
  },
  container: {
    flex: 1,
    flexDirection: 'row',
    padding: 24,
    justifyContent: 'space-between',
  },
  leftPane: {
    flex: 2.5,
    marginRight: 24,
  },
  centerPane: {
    flex: 2,
    justifyContent: 'center',
    alignItems: 'center',
  },
  rightPane: {
    flex: 1.5,
    backgroundColor: colors.cardBackground,
    borderRadius: 16,
    padding: 16,
    shadowColor: colors.shadow,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 6,
  },
  addressBox: {
    marginTop: 16,
  },
  addressText: {
    fontSize: fonts.size.small,
    color: colors.textDark,
    fontWeight: fonts.weight.bold,
  },
  phoneText: {
    fontSize: fonts.size.small,
    color: colors.primary,
    fontWeight: fonts.weight.bold,
    marginTop: 4,
  },
  rightTitle: {
    fontSize: fonts.size.medium,
    fontWeight: fonts.weight.bold,
    color: colors.primary,
    marginBottom: 12,
    textAlign: 'center',
  },
  controls: {
    position: 'absolute',
    bottom: 24,
    left: 24,
    flexDirection: 'row',
  },
  button: {
    backgroundColor: colors.primary,
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 12,
    marginRight: 12,
  },
  buttonText: {
    color: colors.white,
    fontWeight: fonts.weight.bold,
    fontSize: fonts.size.small,
  },
});