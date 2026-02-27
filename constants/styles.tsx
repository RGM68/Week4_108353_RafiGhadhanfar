import { StyleSheet } from "react-native";
import { MD3Theme } from "react-native-paper";

export const createStyles = (theme: MD3Theme) =>
  StyleSheet.create({
    outerContainer: {
      backgroundColor: theme.colors.background,
      padding: 16,
    },
    container: {
      alignItems: "center",
      justifyContent: "center",
      padding: 5,
      display: "flex",
    },
    card: {
      backgroundColor: theme.colors.primary,
      borderWidth: 2,
      borderColor: theme.colors.shadow,
      borderRadius: 8,
      display: "flex",
      flexDirection: "row",
      alignItems: "center",
      padding: 8,
      width: 325,
      gap: 8,
    },
    cardPaper: {
      padding: 8,
      margin: 16,
      backgroundColor: theme.colors.primary,
      borderColor: theme.colors.outline,
      borderWidth: 1,
    },
    cardCover: {
      width: "100%",
      backgroundColor: theme.colors.primary,
      // borderWidth: 2,
      padding: 0,
      borderColor: theme.colors.outline,
      borderRadius: 8,
    },
    avatar: {
      width: 100,
      height: 100,
      borderRadius: 999,
      borderColor: theme.colors.tertiary,
      borderWidth: 2,
      marginVertical: 12,
    },
    button: {
      backgroundColor: theme.colors.secondary,
      marginVertical: 12,
      marginHorizontal: 16,
      borderColor: theme.colors.outline,
      borderWidth: 1,
    },
    defaultText: {
      fontFamily: "Courier",
      color: theme.colors.onPrimary,
    },
    boldText: {
      fontWeight: "bold",
    },
    buttonText: {
      color: theme.colors.onSecondary,
    },
  });

// export default styles;
