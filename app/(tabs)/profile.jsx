import { Image, StyleSheet, Text, View } from "react-native";
import ScrollWrapper from "../../components/ScrollWrapper";

export default function ProfileScreen() {
  return (
    <ScrollWrapper
      bodyColor="#1E88E5" // Light gray body background
      statusBarColor="#000000ff" // Blue top section
      statusBarStyle="light-content"
    >
      {/* Top Section (Profile Header) */}
      <View style={styles.header}>
        <Image
          source={{ uri: "https://i.pravatar.cc/150?img=32" }}
          style={styles.avatar}
        />
        <Text style={styles.name}>Biswajit Dash</Text>
        <Text style={styles.subtitle}>React Native Developer</Text>
      </View>

      {/* Body Section */}
      <View style={styles.body}>
        {Array.from({ length: 10 }, (_, i) => (
          <View style={styles.card} key={i}>
            <Text style={styles.cardTitle}>Contact</Text>
            <Text style={styles.cardText}>biswajit@example.com</Text>
          </View>
        ))}
      </View>
    </ScrollWrapper>
  );
}

const styles = StyleSheet.create({
  header: {
    backgroundColor: "#1E88E5",
    paddingVertical: 40,
    paddingHorizontal: 20,
    alignItems: "center",
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30
  },
  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
    borderWidth: 3,
    borderColor: "#fff",
    marginBottom: 15
  },
  name: {
    fontSize: 22,
    fontWeight: "700",
    color: "#fff"
  },
  subtitle: {
    fontSize: 16,
    color: "#e0e0e0",
    marginTop: 5
  },
  body: {
    padding: 20
  },
  card: {
    backgroundColor: "#fff",
    padding: 15,
    borderRadius: 15,
    marginBottom: 15,
    elevation: 3, // Android shadow
    shadowColor: "#000", // iOS shadow
    shadowOpacity: 0.1,
    shadowRadius: 5,
    shadowOffset: { width: 0, height: 3 }
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: "600",
    marginBottom: 5,
    color: "#333"
  },
  cardText: {
    fontSize: 15,
    color: "#555"
  }
});
