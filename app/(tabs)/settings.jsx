import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import ScrollWrapper from "../../components/ScrollWrapper";

export default function SettingScreen() {
  return (
    <ScrollWrapper
      bodyColor="#f4f4f4"
      statusBarColor="#1e3a8a"
      statusBarStyle="light-content"
    >
      <View style={styles.header}>
        <Image
          source={{ uri: "https://i.pravatar.cc/150?img=3" }}
          style={styles.avatar}
        />
        <Text style={styles.name}>Biswajit Dash</Text>
        <Text style={styles.email}>biswajit@example.com</Text>
        <TouchableOpacity style={styles.editButton}>
          <Text style={styles.editText}>Edit Profile</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Account</Text>
        <TouchableOpacity style={styles.card}>
          <Text style={styles.cardText}>Change Password</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.card}>
          <Text style={styles.cardText}>Privacy Settings</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>App Settings</Text>
        <TouchableOpacity style={styles.card}>
          <Text style={styles.cardText}>Notifications</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.card}>
          <Text style={styles.cardText}>Theme</Text>
        </TouchableOpacity>
      </View>
    </ScrollWrapper>
  );
}

const styles = StyleSheet.create({
  header: {
    alignItems: "center",
    backgroundColor: "#1e3a8a",
    paddingVertical: 30,
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
    marginBottom: 20
  },
  avatar: {
    width: 90,
    height: 90,
    borderRadius: 45,
    marginBottom: 10,
    borderWidth: 3,
    borderColor: "#fff"
  },
  name: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#fff"
  },
  email: {
    fontSize: 14,
    color: "#dbeafe",
    marginBottom: 10
  },
  editButton: {
    backgroundColor: "#2563eb",
    paddingVertical: 6,
    paddingHorizontal: 20,
    borderRadius: 20
  },
  editText: {
    color: "#fff",
    fontWeight: "600"
  },
  section: {
    marginHorizontal: 15,
    marginBottom: 20
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: "600",
    marginBottom: 10,
    color: "#374151"
  },
  card: {
    backgroundColor: "#fff",
    padding: 15,
    borderRadius: 10,
    marginBottom: 10,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 4,
    elevation: 3 // for Android
  },
  cardText: {
    fontSize: 15,
    color: "#111827"
  }
});
