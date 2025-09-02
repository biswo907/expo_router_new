import { Skeleton } from "moti/skeleton";
import { StyleSheet, View } from "react-native";

export default function CardSkeleton() {
  return (
    <View style={styles.card}>
      {/* Profile Image Skeleton */}
      <Skeleton
        width={60}
        height={60}
        radius="round"
        colorMode="light"
        transition={{ type: "timing", duration: 1200 }}
      />

      {/* Content Skeleton */}
      <View style={{ flex: 1, marginLeft: 16 }}>
        <View style={{ marginVertical: 3 }}>
          <Skeleton
            width="70%"
            height={18}
            radius={6}
            colorMode="light"
            transition={{ type: "timing", duration: 1200 }}
          />
        </View>
        <View style={{ marginVertical: 3 }}>
          <Skeleton
            width="50%"
            height={16}
            radius={6}
            colorMode="light"
            style={{ marginTop: 10 }}
            transition={{ type: "timing", duration: 1200 }}
          />
        </View>
        <View style={{ marginVertical: 3 }}>
          <Skeleton
            width="90%"
            height={14}
            radius={6}
            colorMode="light"
            style={{ marginTop: 10 }}
            transition={{ type: "timing", duration: 1200 }}
          />
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: "row",
    alignItems: "center",
    padding: 16,
    backgroundColor: "#fff",
    marginVertical: 8,
    marginHorizontal: 2,
    borderRadius: 16,
    elevation: 3,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 4
  }
});
