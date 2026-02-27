import { createStyles } from "@/constants/styles";
import { Stack } from "expo-router";
import React from "react";
import { ScrollView, View } from "react-native";
import { Button, Text, useTheme } from "react-native-paper";
import { useAppTheme } from "./_layout";
import Users from "./users";

export default function Index() {
  const theme = useTheme();
  const styles = createStyles(theme);
  const { toggleTheme } = useAppTheme();
  return (
    <>
      <ScrollView>
        <Stack.Screen options={{ title: "User List" }} />

        <View style={styles.outerContainer}>
          <Users />
          <Button mode="contained" style={styles.button} onPress={toggleTheme}>
            <Text
              style={[styles.defaultText, styles.boldText, styles.buttonText]}
            >
              Toggle Theme
            </Text>
          </Button>
        </View>
      </ScrollView>
    </>
  );
}
