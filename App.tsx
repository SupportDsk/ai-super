import React, { useState } from "react";
import {
  SafeAreaView, View, Text, TextInput, ScrollView, Pressable,
  StyleSheet, KeyboardAvoidingView, Platform
} from "react-native";
import { StatusBar } from "expo-status-bar";

const tools = [
  { icon: "✦", title: "AI Chat", detail: "Ask anything", color: "#8B7CFF" },
  { icon: "⌕", title: "Research", detail: "Explore the web", color: "#4DB6AC" },
  { icon: "▧", title: "Images", detail: "Create visuals", color: "#F29B69" },
  { icon: "◉", title: "Voice", detail: "Talk naturally", color: "#E879A8" },
  { icon: "</>", title: "Code", detail: "Build & debug", color: "#64A5F5" },
  { icon: "▤", title: "Documents", detail: "Write & summarize", color: "#E8C66A" },
  { icon: "◎", title: "Learn", detail: "Your AI tutor", color: "#7DCB8C" },
  { icon: "↗", title: "Business", detail: "Plan & grow", color: "#67C7D8" }
];

export default function App() {
  const [prompt, setPrompt] = useState("");
  const [active, setActive] = useState("Home");
  const [notice, setNotice] = useState("Your AI workspace, all in one place.");

  const submit = () => {
    if (!prompt.trim()) return;
    setNotice("Your message is ready. Connect an AI provider to enable live answers.");
    setPrompt("");
  };

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar style="light" />
      <KeyboardAvoidingView style={styles.flex} behavior={Platform.OS === "ios" ? "padding" : undefined}>
        <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
          <View style={styles.topbar}>
            <View style={styles.brandRow}>
              <View style={styles.logo}><Text style={styles.logoText}>✦</Text></View>
              <Text style={styles.brand}>AI <Text style={styles.brandAccent}>SUPER</Text></Text>
            </View>
            <View style={styles.freePill}><View style={styles.dot} /><Text style={styles.freeText}>FREE WORKSPACE</Text></View>
          </View>

          <View style={styles.hero}>
            <Text style={styles.eyebrow}>YOUR AI, REIMAGINED</Text>
            <Text style={styles.heading}>One place.{ "\n" }<Text style={styles.headingAccent}>Infinite ideas.</Text></Text>
            <Text style={styles.subheading}>Meet your all-in-one AI workspace. Create, explore, learn, and get things done.</Text>
          </View>

          <View style={styles.promptCard}>
            <View style={styles.promptTop}>
              <Text style={styles.promptSpark}>✦</Text>
              <Text style={styles.promptLabel}>ASK AI SUPER</Text>
              <Text style={styles.demoTag}>SETUP MODE</Text>
            </View>
            <TextInput
              value={prompt}
              onChangeText={setPrompt}
              placeholder="What would you like to do today?"
              placeholderTextColor="#777F96"
              style={styles.input}
              multiline
              returnKeyType="send"
              onSubmitEditing={submit}
            />
            <View style={styles.promptBottom}>
              <Text style={styles.hint}>AI provider connection needed for live answers</Text>
              <Pressable onPress={submit} style={styles.sendButton}><Text style={styles.sendText}>↑</Text></Pressable>
            </View>
          </View>
          <Text style={styles.notice}>{notice}</Text>

          <View style={styles.sectionHeader}>
            <View><Text style={styles.sectionTitle}>Explore AI tools</Text><Text style={styles.sectionSub}>Everything you need to move ideas forward</Text></View>
            <Text style={styles.count}>08 TOOLS</Text>
          </View>
          <View style={styles.grid}>
            {tools.map((tool) => (
              <Pressable key={tool.title} onPress={() => { setActive(tool.title); setNotice(tool.title + " is ready for its provider integration."); }} style={({ pressed }) => [styles.toolCard, pressed && styles.pressed]}>
                <View style={[styles.toolIcon, { backgroundColor: tool.color + "20" }]}><Text style={[styles.toolIconText, { color: tool.color }]}>{tool.icon}</Text></View>
                <Text style={styles.toolTitle}>{tool.title}</Text>
                <Text style={styles.toolDetail}>{tool.detail}</Text>
                <Text style={styles.toolArrow}>↗</Text>
              </Pressable>
            ))}
          </View>

          <View style={styles.bottomCard}>
            <Text style={styles.bottomKicker}>BUILT TO GROW WITH YOU</Text>
            <Text style={styles.bottomTitle}>Simple. Powerful. Yours.</Text>
            <Text style={styles.bottomCopy}>AI Super starts free. Live AI features will be enabled after choosing a model provider. No paid services or subscriptions are activated in this starter.</Text>
          </View>
          <Text style={styles.footer}>AI SUPER · YOUR EVERYDAY AI WORKSPACE</Text>
        </ScrollView>
        <View style={styles.nav}>
          {["Home", "Discover", "Library", "Profile"].map((item, i) => (
            <Pressable key={item} onPress={() => { setActive(item); setNotice(item + " section selected."); }} style={styles.navItem}>
              <Text style={[styles.navIcon, active === item && styles.navActive]}>{["⌂", "⌕", "▤", "◯"][i]}</Text>
              <Text style={[styles.navLabel, active === item && styles.navActive]}>{item}</Text>
            </Pressable>
          ))}
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: "#080B14" },
  flex: { flex: 1 },
  content: { paddingHorizontal: 22, paddingTop: 14, paddingBottom: 34 },
  topbar: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", marginBottom: 38 },
  brandRow: { flexDirection: "row", alignItems: "center", gap: 10 },
  logo: { width: 34, height: 34, borderRadius: 11, backgroundColor: "#7968F5", alignItems: "center", justifyContent: "center" },
  logoText: { color: "white", fontSize: 20, fontWeight: "800" },
  brand: { color: "#F6F7FC", fontSize: 17, fontWeight: "800", letterSpacing: 1.1 },
  brandAccent: { color: "#A69BFF" },
  freePill: { flexDirection: "row", alignItems: "center", gap: 7, borderWidth: 1, borderColor: "#263047", borderRadius: 20, paddingHorizontal: 10, paddingVertical: 7 },
  dot: { width: 6, height: 6, borderRadius: 4, backgroundColor: "#67D69B" },
  freeText: { color: "#AAB3C8", fontSize: 9, fontWeight: "800", letterSpacing: 1 },
  hero: { marginBottom: 25 },
  eyebrow: { color: "#9B8EFF", fontSize: 10, fontWeight: "800", letterSpacing: 2, marginBottom: 13 },
  heading: { color: "#F7F8FD", fontSize: 42, lineHeight: 47, fontWeight: "800", letterSpacing: -1.5 },
  headingAccent: { color: "#A69BFF" },
  subheading: { color: "#9AA4BA", fontSize: 14, lineHeight: 22, marginTop: 14, maxWidth: 330 },
  promptCard: { backgroundColor: "#121827", borderColor: "#303653", borderWidth: 1, borderRadius: 19, padding: 16 },
  promptTop: { flexDirection: "row", alignItems: "center", gap: 8 },
  promptSpark: { color: "#A69BFF", fontSize: 16 },
  promptLabel: { color: "#DDE1F0", fontSize: 10, fontWeight: "800", letterSpacing: 1.2 },
  demoTag: { color: "#A69BFF", backgroundColor: "#282448", overflow: "hidden", borderRadius: 6, paddingHorizontal: 7, paddingVertical: 4, fontSize: 8, fontWeight: "800", marginLeft: "auto" },
  input: { color: "#F5F6FC", fontSize: 15, minHeight: 66, paddingTop: 16, textAlignVertical: "top" },
  promptBottom: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", borderTopWidth: 1, borderTopColor: "#252D40", paddingTop: 12 },
  hint: { color: "#737E96", fontSize: 10, flex: 1 },
  sendButton: { width: 34, height: 34, borderRadius: 11, backgroundColor: "#7968F5", alignItems: "center", justifyContent: "center" },
  sendText: { color: "white", fontSize: 21, fontWeight: "700", marginTop: -2 },
  notice: { color: "#77839B", fontSize: 11, marginTop: 10, marginBottom: 31, paddingHorizontal: 3 },
  sectionHeader: { flexDirection: "row", alignItems: "flex-end", justifyContent: "space-between", marginBottom: 16 },
  sectionTitle: { color: "#F3F4FB", fontSize: 20, fontWeight: "800" },
  sectionSub: { color: "#8994AA", fontSize: 11, marginTop: 5 },
  count: { color: "#8791A8", fontSize: 9, letterSpacing: 1, fontWeight: "800", paddingBottom: 2 },
  grid: { flexDirection: "row", flexWrap: "wrap", gap: 12 },
  toolCard: { width: "48%", minHeight: 137, flexGrow: 1, backgroundColor: "#111827", borderColor: "#252E43", borderWidth: 1, borderRadius: 16, padding: 14 },
  pressed: { opacity: 0.72, transform: [{ scale: 0.98 }] },
  toolIcon: { width: 36, height: 36, borderRadius: 11, alignItems: "center", justifyContent: "center", marginBottom: 13 },
  toolIconText: { fontSize: 18, fontWeight: "800" },
  toolTitle: { color: "#F1F3FA", fontSize: 14, fontWeight: "700" },
  toolDetail: { color: "#8994AA", fontSize: 11, marginTop: 5 },
  toolArrow: { color: "#77839A", position: "absolute", right: 14, top: 14, fontSize: 13 },
  bottomCard: { marginTop: 25, padding: 19, borderRadius: 18, backgroundColor: "#17152B", borderWidth: 1, borderColor: "#37305F" },
  bottomKicker: { color: "#A69BFF", fontSize: 9, fontWeight: "800", letterSpacing: 1.5 },
  bottomTitle: { color: "#F6F4FF", fontSize: 20, fontWeight: "800", marginTop: 9 },
  bottomCopy: { color: "#A6A3BC", fontSize: 12, lineHeight: 19, marginTop: 8 },
  footer: { color: "#58637B", textAlign: "center", fontSize: 9, letterSpacing: 1.1, marginTop: 27 },
  nav: { height: 67, backgroundColor: "#0D1220", borderTopWidth: 1, borderTopColor: "#202A3D", flexDirection: "row", justifyContent: "space-around", alignItems: "center", paddingBottom: Platform.OS === "ios" ? 4 : 0 },
  navItem: { alignItems: "center", gap: 4, minWidth: 60 },
  navIcon: { color: "#66718A", fontSize: 20 },
  navLabel: { color: "#66718A", fontSize: 9, fontWeight: "600" },
  navActive: { color: "#A69BFF" }
});
