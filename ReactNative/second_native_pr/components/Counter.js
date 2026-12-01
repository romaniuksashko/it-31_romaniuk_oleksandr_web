import { Text, View, Pressable, StyleSheet } from "react-native"
import { useState, useEffect } from "react"


export default function Counter({isDark}) {
  const [count, setCount] = useState(0)

  useEffect(() => {
    console.log("Лічильник було змінено");
  }, [count])

  return (<View style={[styles.counter, isDark && styles.counterDark]}>
    <View style={styles.count}>
      <Text style={isDark && styles.textDark}>Count: </Text>
      <Text style={[styles.countZero, isDark && styles.textDark, count > 0 && styles.countSmall, count > 0 && isDark && styles.countSmallDark, count > 10 && styles.countBig, count > 10 && isDark && styles.countBigDark]}>{count}</Text>
    </View>
    <View style={styles.buttons}>
      <Pressable onPress={() => setCount(prev => prev + 1)} style={({ pressed }) => [styles.button, pressed && styles.buttonPressed]}>
        <Text style={styles.buttonText}>+</Text>
      </Pressable>
      <Pressable onPress={() => setCount(prev => prev !== 0 ? prev - 1 : prev)} style={({ pressed }) => [styles.button, pressed && styles.buttonPressed]}>
        <Text style={styles.buttonText}>-</Text>
      </Pressable>
      <Pressable onPress={() => setCount(0)} style={({ pressed }) => [styles.button, pressed && styles.buttonPressed]}>
        <Text style={styles.buttonText}>Скинути</Text>
      </Pressable>
    </View>
  </View>)
}

const styles = StyleSheet.create({
  counter: {
    backgroundColor: "#e9e9e9",
    borderColor: "#000000",
    borderWidth: 2,
    borderRadius: 10,
    padding: 10,
  },

  counterDark: {
    backgroundColor: "#505050",
    borderColor: "#d3d3d3"
  },

  textDark: {
    color: "#ededed"
  },

  count: {
    fontSize: 14,
    fontWeight: "600",
    lineHeight: "1.25",
    marginBottom: 5,
    flexDirection: "row"
  },

  countZero: {
    color: "#4d4d4d"
  },

  countSmall: {
    color: "#00a323"
  },

  countSmallDark: {
    color: "#00ea33"
  },

  countBig: {
    color: "#d90000"
  },

  countBigDark: {
    color: "#e95555"
  },

  buttons: {
    flexDirection: "row",
    alignItems: "center",
    gap: 7
  },

  button: {
    backgroundColor: "#526fff",
    padding: 5,
    borderRadius: 5
  },

  buttonPressed: {
    backgroundColor: "#526fffb1"
  },

  buttonText: {
    color: "#FFFFFF",
    fontSize: 14,
    lineHeight: "1.25"
  }
})