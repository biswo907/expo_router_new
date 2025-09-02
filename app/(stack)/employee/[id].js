import { useLocalSearchParams, useRouter } from "expo-router";
import { StyleSheet, Text, View } from "react-native";
import ScrollWrapper from "../../../components/ScrollWrapper";
import CustomHeader from "../../../components/commonHeader";

export default function EmployeeDetails() {
  const params = useLocalSearchParams(); // receive full object
  const { name, role, email, phone } = params;
  const router = useRouter();

  return (
    <ScrollWrapper
      bodyColor="#f2f4f7"
      statusBarColor="#007bff"
      statusBarStyle="light-content"
      contentContainerStyle={styles.container}
    >
      <CustomHeader
        title="Employee Details"
        backgroundColor="#007bff"
        onBackPress={() => router.back()}
      />
      <View style={styles.card}>
        <Text style={styles.name}>
          {name}
        </Text>
        <Text style={styles.role}>
          {role}
        </Text>
        <Text style={styles.info}>
          Email: {email}
        </Text>
        <Text style={styles.info}>
          Phone: {phone}
        </Text>
      </View>
    </ScrollWrapper>
  );
}

const styles = StyleSheet.create({
  container: { paddingHorizontal: 0, paddingTop: 0, paddingBottom: 40 },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#007bff",
    marginBottom: 20,
    textAlign: "center"
  },
  card: {
    backgroundColor: "#fff",
    padding: 20,
    borderRadius: 12,
    marginBottom: 15,
    elevation: 4,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4
  },
  name: { fontSize: 20, fontWeight: "600", marginBottom: 5 },
  role: { fontSize: 16, color: "#555", marginBottom: 10 },
  info: { fontSize: 14, color: "#555", marginBottom: 5 }
});
