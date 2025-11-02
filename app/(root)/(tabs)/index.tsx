import { Link } from "expo-router";
import { Text, View } from "react-native";

export default function Index() {
  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <Text>Edit app/index.tsx to edit this screen.</Text>
      <Text className="flex text-rose-300 text-3xl font-rubik">Welcome.</Text>
      <Link href={"/sign-in"}>sign in</Link>
    </View>
  );
}
