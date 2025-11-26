import * as responsive from '@/constants/responsive';
import React from 'react';
import { Platform, ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

type Props = {
  children: React.ReactNode;
  footerHeight?: number;
};

export default function ResponsiveScreen({ children, footerHeight = 110 }: Props) {
  const horizontalPadding = responsive.getHorizontalPadding();

  return (
    <SafeAreaView style={styles.safeArea} edges={["top", "left", "right", "bottom"]}>
      <View
        style={[
          styles.container,
          Platform.OS === 'web' ? styles.webMinHeight : null,
          { paddingHorizontal: horizontalPadding },
        ]}
      >
        <ScrollView
          style={[styles.scroll, Platform.OS === 'web' ? styles.webScroll : null]}
          contentContainerStyle={[styles.contentContainer, { paddingBottom: footerHeight + responsive.padding.lg }]}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={Platform.OS !== 'web'}
        >
          <View style={styles.inner}>{children}</View>
        </ScrollView>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#2F2F2F' },
  container: { flex: 1 },
  webMinHeight: { minHeight: '100vh' },
  scroll: { flex: 1 },
  webScroll: { overflowY: 'auto' as any },
  contentContainer: { flexGrow: 1 },
  inner: { width: '100%', maxWidth: 480, alignSelf: 'center', paddingHorizontal: 16, paddingVertical: 24 },
});
