import { StyleSheet, Text, View, Image, Pressable, Alert } from 'react-native';

export default function App() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Мій перший мобільний застосунок</Text>
      <Image source={{ uri: "https://cdn.sanity.io/images/71jmx9y3/production/9bde5d0492154b1e7924e3cb602d702542f7f0d6-5000x3816.jpg?auto=format&fit=max&q=75&w=2500"}} style={styles.image} />
      <Text style={styles.name}>Романюк Олександр</Text>
      <Text style={styles.group}>Група ІТ-31</Text>
      <Text style={styles.text}>Перший застосунок на React Native. Простий, але стильний</Text> 
      <Pressable style={styles.greetingButton}>
        <Text style={styles.greetingText} onPress={() => Alert.alert('Вітаю!', 'Ви створили свій перший застосунок!')}>Привітатися</Text>
      </Pressable>
      <Pressable style={styles.infoButton}>
        <Text style={styles.infoText} onPress={() => Alert.alert('Про застосунок', 'Створено 26.11.2026 в ReactNative на Expo')}>Про застосунок</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#3c8dff',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 15
  },

  title: {
    textAlign: "center",
    fontSize: 24,
    color: "#ffffff",
    fontWeight: "600"
  },

  name: {
    color: "#fff0b9",
    fontSize: 16
  },

  group: {
    color: "#ffffff",
    fontSize: 14,
    fontWeight: "600"
  },

  text: {
    textAlign: "center",
    color: "#525252"
  },

  image: {
    width: 300,
    height: 150,
    borderRadius: 20
  },

  greetingButton: {
    padding: 10,
    backgroundColor: "#00d5d2",
    borderRadius: 20
  },

  greetingText: {
    fontWeight: "600"
  },

  infoButton: {
    padding: 10,
    backgroundColor: "#d5a300",
    borderRadius: 20
  },

  infoText: {
    fontWeight: "600"
  },
});
