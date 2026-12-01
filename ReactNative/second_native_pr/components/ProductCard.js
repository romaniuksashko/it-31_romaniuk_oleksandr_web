import { Text, View, Pressable, Image, Alert, StyleSheet } from "react-native"
import { useState } from "react"


export default function ProductCard({title, price, image, description, isDark}) {
  const [isFavorite, setIsFavorite] = useState(false)
  const toggleFavorite = () => {
    setIsFavorite((prev) => !prev);
  };

  return (<Pressable onLongPress={() => Alert.alert(title, description)} style={[styles.card, isDark ? styles.cardDark : null]}>
    <Image source={{ uri: image }} style={styles.image} resizeMode="cover" />
    <Text style={[styles.title, isDark ? styles.textDark : null]}>{title}</Text>
    <View style={styles.price}>
      <Text style={isDark ? styles.textDark : null}>Ціна:</Text>
      <Text style={isDark ? styles.textDark : null}>{price} грн</Text>
    </View>
    <Pressable onPress={() => toggleFavorite()} style={({ pressed }) => [styles.button, !isFavorite && styles.buttonAdd, !isFavorite && pressed && styles.buttonAddPressed, isFavorite && styles.buttonDelete, isFavorite && pressed && styles.buttonDeletePressed]}>
      <Text style={styles.buttonText}>{isFavorite ? "Видалити з улюблених" : "Додати до улюблених"}</Text>
    </Pressable>
  </Pressable>)
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#d3d3d3",
    borderColor: "#505050",
    borderWidth: 2,
    borderRadius: 10,
    padding: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 4
  },

  cardDark: {
    backgroundColor: "#505050",
    borderColor: "#d3d3d3",
    shadowColor: "#FFFFFF"
  },

  textDark: {
    color: "#ededed"
  },

  image: {
    width: 200,
    height: 150,
    borderRadius: 20,
    marginBottom: 10,
    marginLeft: "auto",
    marginRight: "auto"
  },

  title: {
    fontSize: 16,
    fontWeight: "600",
    lineHeight: "1.25",
    textAlign: "center",
    marginBottom: 5
  },

  price: {
    lineHeight: "1.25",
    marginBottom: 5,
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 5
  },

  button: {
    padding: 5,
    borderRadius: 5
  },

  buttonAdd: {
    backgroundColor: "#00ac1a",
  },

  buttonAddPressed: {
    backgroundColor: "#00ac1ab2",
  },

  buttonDelete: {
    backgroundColor: "#ac0000",
  },

  buttonDeletePressed: {
    backgroundColor: "#ac0000ba",
  },

  buttonText: {
    color: "#FFFFFF",
    fontSize: 14,
    fontWeight: "600",
    lineHeight: "1.25",
    textAlign: "center"
  }
})