import { ScrollView, Text, StyleSheet, View } from "react-native"

export default function App() {
  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.contentContainer}>
      <View style={styles.header}>
        <Text style={styles.title}>Elegant Collection</Text>
        <Text style={styles.subtitle}>Curated items for modern living</Text>
      </View>

      <View style={styles.content}>
        {Array.from({ length: 20 }, (_, i) => (
          <View key={i} style={styles.card}>
            <View style={styles.cardContent}>
              <View style={styles.iconContainer}>
                <View style={styles.icon} />
              </View>
              <View style={styles.textContainer}>
                <Text style={styles.itemTitle}>Premium Item {i + 1}</Text>
                <Text style={styles.itemDescription}>Carefully crafted with attention to detail</Text>
              </View>
              <View style={styles.badge}>
                <Text style={styles.badgeText}>{String(i + 1).padStart(2, "0")}</Text>
              </View>
            </View>
          </View>
        ))}
      </View>

      <View style={styles.footer}>
        <Text style={styles.footerText}>End of collection</Text>
      </View>
    </ScrollView>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#faf9f7",
  },
  contentContainer: {
    paddingBottom: 40,
  },
  header: {
    paddingTop: 60,
    paddingHorizontal: 24,
    paddingBottom: 32,
    alignItems: "center",
  },
  title: {
    fontSize: 32,
    fontWeight: "300",
    color: "#2c2c2c",
    marginBottom: 8,
    letterSpacing: -0.5,
  },
  subtitle: {
    fontSize: 16,
    color: "#6b6b6b",
    fontWeight: "400",
  },
  content: {
    paddingHorizontal: 20,
  },
  card: {
    backgroundColor: "#ffffff",
    marginBottom: 16,
    borderRadius: 16,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 3,
  },
  cardContent: {
    padding: 20,
    flexDirection: "row",
    alignItems: "center",
  },
  iconContainer: {
    marginRight: 16,
  },
  icon: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: "#e8e5e0",
  },
  textContainer: {
    flex: 1,
  },
  itemTitle: {
    fontSize: 18,
    fontWeight: "500",
    color: "#2c2c2c",
    marginBottom: 4,
    letterSpacing: -0.2,
  },
  itemDescription: {
    fontSize: 14,
    color: "#8a8a8a",
    fontWeight: "400",
    lineHeight: 20,
  },
  badge: {
    backgroundColor: "#f5f3f0",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
    marginLeft: 12,
  },
  badgeText: {
    fontSize: 12,
    fontWeight: "600",
    color: "#6b6b6b",
    letterSpacing: 0.5,
  },
  footer: {
    paddingTop: 32,
    paddingBottom: 20,
    alignItems: "center",
  },
  footerText: {
    fontSize: 14,
    color: "#a0a0a0",
    fontWeight: "400",
  },
})
