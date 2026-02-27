import * as Font from "expo-font";
import { SplashScreen, Stack } from "expo-router";
import React from "react";
import { MD3DarkTheme, MD3LightTheme, PaperProvider } from "react-native-paper";
import { COLORS } from "../constants/colors";

const customDarkTheme = { ...MD3DarkTheme, colors: COLORS.dark };
const customLightTheme = { ...MD3LightTheme, colors: COLORS.light };

const ThemeContext = React.createContext({
  toggleTheme: () => {},
  isDarkTheme: false,
});
export const useAppTheme = () => React.useContext(ThemeContext);

export default function RootLayout() {
  const [isDarkTheme, setIsDarkTheme] = React.useState(false);
  const [isFontLoaded, setIsFontLoaded] = React.useState(false);
  React.useEffect(() => {
    async function prepare() {
      try {
        await Font.loadAsync({
          Courier: require("../assets/fonts/COURI.TTF"),
          CopperplateL: require("../assets/fonts/COPRGTL.TTF"),
          CopperplateB: require("../assets/fonts/COPRGTB.TTF"),
          Elephant: require("../assets/fonts/Elephant.ttf"),
          Felixti: require("../assets/fonts/FELIXTI.TTF"),
        });
        await new Promise((resolve) => setTimeout(resolve, 2000));
      } catch (e) {
        console.warn(e);
      } finally {
        setIsFontLoaded(true);
        await SplashScreen.hideAsync();
      }
    }

    prepare();
  }, []);

  if (!isFontLoaded) {
    return null;
  }
  const toggleTheme = () => {
    setIsDarkTheme((prev) => !prev);
  };
  const theme = isDarkTheme ? customDarkTheme : customLightTheme;
  return (
    <ThemeContext.Provider value={{ toggleTheme, isDarkTheme }}>
      <PaperProvider theme={theme}>
        <Stack />
      </PaperProvider>
    </ThemeContext.Provider>
  );
}
