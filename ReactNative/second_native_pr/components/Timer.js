import { Text, View, Pressable, StyleSheet } from "react-native"
import { useState, useEffect } from "react"

export default function Timer({isDark}) {
  const [seconds, setSeconds] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setSeconds((prev) => prev + 1)
    }, 1000)
    return () => clearInterval(interval)
  },[])

  return (<View style={[styles.timer, isDark && styles.timerDark]}>
    <Text style={[styles.time, isDark && styles.textDark]}>Час: {seconds} с</Text>
    <Pressable onPress={() => setSeconds(0)} style={({ pressed }) => [styles.button, pressed && styles.buttonPressed]}>
      <Text style={styles.buttonText}>Скинути час</Text>
    </Pressable>
  </View>)
}

const styles = StyleSheet.create({
  timer: {
    backgroundColor: "#e9e9e9",
    borderColor: "#000000",
    borderWidth: 2,
    borderRadius: 10,
    padding: 10
  },

  timerDark: {
    backgroundColor: "#505050",
    borderColor: "#d3d3d3"
  },

  textDark: {
    color: "#ededed"
  },

  time: {
    fontSize: 14,
    fontWeight: "600",
    lineHeight: "1.25",
    textAlign: "center",
    marginBottom: 5
  },

  button: {
    backgroundColor: "#ff3d3d",
    padding: 5,
    borderRadius: 5
  },

  buttonPressed: {
    backgroundColor: "#ff3d3dab"
  },

  buttonText: {
    color: "#FFFFFF",
    fontSize: 14,
    lineHeight: "1.25",
    fontWeight: "600"
  }
})