import React from "react";
import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import ScrollWrapper from "../../components/ScrollWrapper";

const ExploreScreen = () => {
  return (
    <ScrollWrapper
      bodyColor="#f9f9f9"
      statusBarColor="#4c669f"
      statusBarStyle="light-content"
      contentContainerStyle={{ paddingHorizontal: 16, paddingVertical: 20 }}
    >
      {/* Header Section */}
      <View style={styles.header}>
        <Text style={styles.greeting}>Welcome Back,</Text>
        <Text style={styles.username}>Biswajit 👋</Text>
      </View>

      {/* Profile Card */}
      <View style={styles.profileCard}>
        <Image
          source={{
            uri: "https://i.pravatar.cc/150?img=12"
          }}
          style={styles.avatar}
        />
        <View>
          <Text style={styles.name}>Biswajit Dash</Text>
          <Text style={styles.role}>React Native Developer</Text>
        </View>
      </View>

      {/* Quick Actions */}
      <Text style={styles.sectionTitle}>Quick Actions</Text>
      <View style={styles.quickActions}>
        <TouchableOpacity style={styles.actionButton}>
          <Text style={styles.actionText}>My Tasks</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.actionButton}>
          <Text style={styles.actionText}>Profile</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.actionButton}>
          <Text style={styles.actionText}>Settings</Text>
        </TouchableOpacity>
      </View>

      {/* Feature Section */}
      <Text style={styles.sectionTitle}>Latest Updates</Text>

      {Array.from({ length: 10 }, (_, i) => (
        <View style={styles.featureCard} key={i}>
          <Text style={styles.featureTitle}>New feature available!</Text>
          <Text style={styles.featureDescription}>
            You can now track your progress directly from your dashboard. Check
            it out today!
          </Text>
          <TouchableOpacity style={styles.learnMoreBtn}>
            <Text style={styles.learnMoreText}>Learn More</Text>
          </TouchableOpacity>
        </View>
      ))}
    </ScrollWrapper>
  );
};

const styles = StyleSheet.create({
  header: {
    marginBottom: 20
  },
  greeting: {
    fontSize: 18,
    color: "#666"
  },
  username: {
    fontSize: 26,
    fontWeight: "bold",
    color: "#333"
  },
  profileCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    padding: 16,
    borderRadius: 16,
    marginBottom: 24,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 8,
    elevation: 3
  },
  avatar: {
    width: 64,
    height: 64,
    borderRadius: 32,
    marginRight: 16
  },
  name: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#222"
  },
  role: {
    fontSize: 14,
    color: "#666"
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#333",
    marginBottom: 10
  },
  quickActions: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 24
  },
  actionButton: {
    backgroundColor: "#4c669f",
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 12
  },
  actionText: {
    color: "#fff",
    fontWeight: "600"
  },
  featureCard: {
    backgroundColor: "#fff",
    padding: 16,
    borderRadius: 16,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 8,
    elevation: 3,
    marginVertical: 12
  },
  featureTitle: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#333",
    marginBottom: 6
  },
  featureDescription: {
    fontSize: 14,
    color: "#666",
    marginBottom: 10
  },
  learnMoreBtn: {
    backgroundColor: "#4c669f",
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 10,
    alignSelf: "flex-start"
  },
  learnMoreText: {
    color: "#fff",
    fontWeight: "600"
  }
});

export default ExploreScreen;
