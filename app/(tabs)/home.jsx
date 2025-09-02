import { useRouter } from "expo-router";
import { StyleSheet, Text, TouchableOpacity } from "react-native";
import ScrollWrapper from "../../components/ScrollWrapper";
import CardSkeleton from "../../components/skeleton";
import SCREENS from "../../constants/screensConfig";

export default function HomeScreen() {
  const router = useRouter();

  const handleGoToEmployees = () => {
    router.push({
      pathname: SCREENS.EMPLOYEE_LIST.NAME
    });
  };

  const goToProfile = () => {
    router.push({
      pathname: SCREENS?.TAB_PROFILE?.NAME // preview page inside tabs
    });
  };

  return (
    <ScrollWrapper
      bodyColor="#f8f9fa"
      statusBarColor="#007bff"
      statusBarStyle="light-content"
      // contentContainerStyle={styles.container}
    >
      <TouchableOpacity style={styles.button} onPress={handleGoToEmployees}>
        <Text style={styles.buttonText}>View All Employees</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.button} onPress={goToProfile}>
        <Text style={styles.buttonText}>Go to Preview</Text>
      </TouchableOpacity>

      <CardSkeleton />
      <CardSkeleton />
      <CardSkeleton />
      <CardSkeleton />
      <CardSkeleton />
      <CardSkeleton />
    </ScrollWrapper>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    flex: 1,
    justifyContent: "center",
    alignItems: "center"
  },
  header: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#007bff",
    marginBottom: 30,
    marginTop: 30,
    textAlign: "center"
  },
  button: {
    backgroundColor: "#007bff",
    paddingVertical: 15,
    paddingHorizontal: 30,
    borderRadius: 12,
    elevation: 3,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    marginVertical: 10
  },
  buttonText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "bold"
  }
});
