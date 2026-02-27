import { createStyles } from "@/constants/styles";
import { Card, Text, useTheme } from "react-native-paper";
import userData from "../data/data.json";
export default function Users() {
  const theme = useTheme();
  const styles = createStyles(theme);
  return (
    <>
      {/* {userData.map((users, index) => (
        <View style={styles.container} key={index}>
          <View style={styles.card}>
            <Image source={{ uri: users.banner }} />
            <Image source={{ uri: users.photo_url }} style={styles.avatar} />
            <View>
              <Text style={[styles.defaultText, styles.boldText]}>
                {users.name}
              </Text>
              <Text style={styles.defaultText}>{users.email}</Text>
            </View>
          </View>
        </View>
      ))} */}

      {userData.map((users, index) => (
        <Card key={index} style={styles.cardPaper}>
          <Card.Cover source={{ uri: users.banner }} style={styles.cardCover} />
          {/* <Card.Title
            title={users.name}
            titleStyle={[styles.defaultText, styles.boldText]}
          /> */}
          <Card.Content>
            <Card.Cover
              source={{ uri: users.photo_url }}
              style={styles.avatar}
            />
            <Text
              variant="titleMedium"
              style={[styles.defaultText, styles.boldText]}
            >
              {users.name}
            </Text>
            <Text variant="bodyMedium" style={styles.defaultText}>
              {users.email}
            </Text>
          </Card.Content>
        </Card>
      ))}
    </>
  );
}
