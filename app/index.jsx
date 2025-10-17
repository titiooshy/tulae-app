// app/index.tsx
import React from "react";
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Platform,
  SafeAreaView,
} from "react-native";
import { Link } from "expo-router";
import { Ionicons } from "@expo/vector-icons";

// Optional: gradient; install with `npx expo install expo-linear-gradient`
let LinearGradient: any;
try {
  // dynamic require keeps web from crashing if package is missing
  // (if you installed expo-linear-gradient, this will succeed)
  // eslint-disable-next-line @typescript-eslint/no-var-requires
  LinearGradient = require("expo-linear-gradient").LinearGradient;
} catch (e) {
  LinearGradient = null;
}

const lessons = [
  { id: "warmup", title: "Warm Up", type: "fitness", icon: "flame" },
  { id: "breathing", title: "Breathing Basics", type: "meditation", icon: "leaf" },
  { id: "strength", title: "Core Strength", type: "fitness", icon: "barbell" },
  { id: "focus", title: "Focus Practice", type: "meditation", icon: "sparkles" },
  { id: "cooldown", title: "Cool Down", type: "fitness", icon: "snow" },
  { id: "sleep", title: "Sleep Calm", type: "meditation", icon: "moon" },
];

export default function LessonMap() {
  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.header}>
        <Text style={styles.title}>🌿 FitMind Journey</Text>
        <Text style={styles.subtitle}>Build your body & calm your mind</Text>
      </View>

      <FlatList
        data={lessons}
        numColumns={2}
        columnWrapperStyle={styles.columnWrapper}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.lessonGrid}
        renderItem={({ item }) => {
          const colors =
            item.type === "fitness"
              ? ["#4DD0E1", "#00BCD4"]
              : ["#B39DDB", "#7E57C2"];

          const BubbleWrapper: React.ComponentType<any> = LinearGradient ? LinearGradient : View;
          const bubbleProps = LinearGradient ? { colors, style: styles.lessonBubble } : { style: styles.lessonBubble };

          return (
            // Wrap Link around a View for web-safety (avoid asChild issues)
            <Link href={`/lesson/${item.id}`} style={{ textDecorationLine: "none" }}>
              <View style={styles.linkWrapper}>
                <BubbleWrapper {...bubbleProps}>
                  <TouchableOpacity
                    activeOpacity={0.85}
                    style={styles.touchableInner}
                    // onPress handled by Link; keep TouchableOpacity for press feedback
                  >
                    <Ionicons
                      name={Platform.select({ web: item.icon + "-outline", default: item.icon + "-outline" })}
                      size={36}
                      color={item.type === "fitness" ? "#004D40" : "#6A1B9A"}
                    />
                    <Text style={styles.bubbleTitle}>{item.title}</Text>
                  </TouchableOpacity>
                </BubbleWrapper>
                {/* small progress badge example */}
                <View style={styles.progressBadge}>
                  <Text style={styles.progressText}>0 XP</Text>
                </View>
              </View>
            </Link>
          );
        }}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: "#F5FAFF" },
  header: { paddingTop: 18, paddingBottom: 8, alignItems: "center" },
  title: {
    fontSize: 28,
    fontWeight: "700",
    color: "#2E7D32",
    textAlign: "center",
  },
  subtitle: {
    fontSize: 14,
    color: "#555",
    textAlign: "center",
    marginTop: 6,
  },
  lessonGrid: {
    paddingHorizontal: 18,
    paddingTop: 14,
    paddingBottom: 30,
  },
  columnWrapper: {
    justifyContent: "space-between",
    marginBottom: 8,
  },
  linkWrapper: {
    width: "48%",
    alignItems: "center",
    marginBottom: 12,
  },
  lessonBubble: {
    width: 150,
    height: 150,
    borderRadius: 999,
    justifyContent: "center",
    alignItems: "center",
    shadowColor: "#000",
    shadowOpacity: 0.12,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 4 },
    elevation: 4,
  },
  touchableInner: {
    justifyContent: "center",
    alignItems: "center",
  },
  bubbleTitle: {
    fontSize: 15,
    fontWeight: "600",
    color: "#222",
    marginTop: 10,
    textAlign: "center",
  },
  progressBadge: {
    position: "absolute",
    top: 10,
    right: 6,
    backgroundColor: "#fff",
    borderRadius: 12,
    paddingVertical: 3,
    paddingHorizontal: 8,
    shadowColor: "#000",
    shadowOpacity: 0.06,
    shadowRadius: 4,
    elevation: 2,
  },
  progressText: {
    fontSize: 11,
    fontWeight: "700",
    color: "#333",
  },
});
