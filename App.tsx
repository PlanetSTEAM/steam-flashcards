import { useEffect, useMemo, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import data from './data/cards.json';
import { Deck, Mark, Progress, deckStats, markCard, sessionOrder } from './src/review';
import { loadProgress, resetProgress, saveProgress } from './src/storage';

const decks = data.decks as Deck[];

export default function App() {
  const [progress, setProgress] = useState<Progress>({});
  const [deck, setDeck] = useState<Deck | null>(null);

  useEffect(() => {
    loadProgress().then(setProgress);
  }, []);

  const update = (next: Progress) => {
    setProgress(next);
    saveProgress(next);
  };

  return (
    <SafeAreaProvider>
    <SafeAreaView style={s.root}>
      <StatusBar style="dark" />
      {deck ? (
        <Study deck={deck} progress={progress} onMark={update} onExit={() => setDeck(null)} />
      ) : (
        <Home
          progress={progress}
          onPick={setDeck}
          onReset={() => resetProgress().then(() => setProgress({}))}
        />
      )}
    </SafeAreaView>
    </SafeAreaProvider>
  );
}

function Home(props: { progress: Progress; onPick: (d: Deck) => void; onReset: () => void }) {
  return (
    <ScrollView contentContainerStyle={s.pad}>
      <Text style={s.h1} accessibilityRole="header">STEAM Flashcards</Text>
      {decks.map((d) => {
        const st = deckStats(d, props.progress);
        return (
          <Pressable key={d.id} style={s.deck} onPress={() => props.onPick(d)} accessibilityRole="button">
            <Text style={s.deckTitle}>{d.title}</Text>
            <Text style={s.muted}>
              {st.known}/{st.total} lo sé · {st.review} por repasar · {st.unseen} nuevas
            </Text>
          </Pressable>
        );
      })}
      <Pressable onPress={props.onReset} accessibilityRole="button">
        <Text style={s.link}>Reiniciar progreso</Text>
      </Pressable>
    </ScrollView>
  );
}

function Study(props: { deck: Deck; progress: Progress; onMark: (p: Progress) => void; onExit: () => void }) {
  // Freeze the order when the session starts so cards don't jump while marking.
  const order = useMemo(() => sessionOrder(props.deck.cards, props.progress), [props.deck]);
  const [i, setI] = useState(0);
  const [flipped, setFlipped] = useState(false);

  if (i >= order.length) {
    const st = deckStats(props.deck, props.progress);
    return (
      <View style={s.pad}>
        <Text style={s.h1}>¡Sesión terminada!</Text>
        <Text style={s.body}>Sabes {st.known} de {st.total}. Por repasar: {st.review}.</Text>
        <Btn label="Volver" onPress={props.onExit} />
      </View>
    );
  }

  const card = order[i];
  const mark = (m: Mark) => {
    props.onMark(markCard(props.progress, card.id, m));
    setFlipped(false);
    setI(i + 1);
  };

  return (
    <View style={s.pad}>
      <Pressable onPress={props.onExit} accessibilityRole="button">
        <Text style={s.link}>← {props.deck.title}</Text>
      </Pressable>
      <Text style={s.muted}>{i + 1} / {order.length}</Text>
      <Pressable style={s.card} onPress={() => setFlipped(!flipped)} accessibilityRole="button"
        accessibilityHint="Toca para ver la respuesta">
        <Text style={s.cardText}>{flipped ? card.a : card.q}</Text>
        {!flipped && <Text style={s.muted}>Toca para ver la respuesta</Text>}
      </Pressable>
      {flipped && (
        <View style={s.row}>
          <Btn label="Repasar" color="#d97706" onPress={() => mark('review')} />
          <Btn label="Lo sé" color="#16a34a" onPress={() => mark('known')} />
        </View>
      )}
    </View>
  );
}

function Btn(p: { label: string; onPress: () => void; color?: string }) {
  return (
    <Pressable style={[s.btn, { backgroundColor: p.color ?? '#4f46e5' }]} onPress={p.onPress}
      accessibilityRole="button">
      <Text style={s.btnText}>{p.label}</Text>
    </Pressable>
  );
}

const s = StyleSheet.create({
  root: { flex: 1, backgroundColor: '#f8fafc' },
  pad: { padding: 20, gap: 14 },
  h1: { fontSize: 26, fontWeight: '700', color: '#0f172a', marginTop: 20 },
  body: { fontSize: 17, color: '#0f172a' },
  muted: { color: '#64748b' },
  link: { color: '#4f46e5', fontSize: 16, paddingVertical: 8 },
  deck: { backgroundColor: '#fff', padding: 18, borderRadius: 14, borderWidth: 1, borderColor: '#e2e8f0', gap: 4 },
  deckTitle: { fontSize: 18, fontWeight: '600', color: '#0f172a' },
  card: { backgroundColor: '#fff', minHeight: 260, borderRadius: 18, padding: 24, justifyContent: 'center',
    alignItems: 'center', gap: 12, borderWidth: 1, borderColor: '#e2e8f0' },
  cardText: { fontSize: 21, textAlign: 'center', color: '#0f172a' },
  row: { flexDirection: 'row', gap: 12 },
  btn: { flex: 1, paddingVertical: 16, borderRadius: 12, alignItems: 'center' },
  btnText: { color: '#fff', fontSize: 17, fontWeight: '600' },
});
