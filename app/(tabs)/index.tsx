import { StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { useThemeColor } from '@/hooks/use-theme-color';

export default function HomeScreen() {
  const iconMuted = useThemeColor({}, 'icon');

  return (
    <ThemedView style={styles.container}>
      <SafeAreaView style={styles.safe} edges={['top']}>
        <View style={styles.header}>
          <ThemedText type="title" style={styles.title}>
            PT-Tracker
          </ThemedText>
          <ThemedText style={[styles.tagline, { color: iconMuted }]}>
            Antrenmanlarını takip et
          </ThemedText>
        </View>

        <View style={styles.content}>
          <View style={[styles.emptyCard, { borderColor: iconMuted + '30' }]}>
            <ThemedText style={[styles.emptyTitle, { color: iconMuted }]}>
              İpek ASKIMMMMMM
            </ThemedText>
            <ThemedText style={[styles.emptyHint, { color: iconMuted }]}>
              Seni çok seviyorum. test
            </ThemedText>
          </View>
        </View>
      </SafeAreaView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  safe: {
    flex: 1,
    paddingHorizontal: 24,
  },
  header: {
    paddingTop: 24,
    paddingBottom: 32,
  },
  title: {
    fontSize: 28,
    letterSpacing: -0.5,
  },
  tagline: {
    fontSize: 15,
    marginTop: 4,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
  },
  emptyCard: {
    paddingVertical: 32,
    paddingHorizontal: 24,
    borderRadius: 16,
    borderWidth: 1,
    borderStyle: 'dashed',
    alignItems: 'center',
  },
  emptyTitle: {
    fontSize: 17,
    fontWeight: '600',
  },
  emptyHint: {
    fontSize: 14,
    marginTop: 8,
    textAlign: 'center',
  },
});
