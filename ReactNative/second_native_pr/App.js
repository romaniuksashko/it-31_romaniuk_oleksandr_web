import { StatusBar } from 'expo-status-bar';
import { StyleSheet, FlatList, View, useWindowDimensions, useColorScheme } from 'react-native';
import Counter from './components/Counter';
import ProductCard from './components/ProductCard';
import Timer from './components/Timer';

export default function App() {
  const { width } = useWindowDimensions()
  const scheme = useColorScheme()
  const isDark = scheme === "dark"
  
  const columns = width >= 600 ? 2 : 1

  const products = [{
    id: 1,
    title: 'Навушники',
    price: 2499.00,
    image: 'https://cdn.pixabay.com/photo/2018/09/17/14/27/headphones-3683983_1280.jpg',
    description: 'Бездротові навушники з якісним звуком та шумозаглушенням.',

  },
    {
    id: 2,
    title: 'Годинник',
    price: 1899.00,
    image: 'https://cdn.pixabay.com/photo/2015/08/15/15/21/smart-watch-889639_1280.jpg',
    description: 'Смартгодинник із моніторингом активності та пульсу.',
  
  },
  {
    id: 3,
    title: 'Колонка',
    price: 1299.00,
    image: 'https://cdn.pixabay.com/photo/2015/10/04/21/58/speakers-971968_1280.png',
    description: 'Портативна Bluetooth-колонка з потужним звучанням.',
  }]
  return (
    <View style={[styles.container, !isDark && styles.light, isDark && styles.dark]}>
      <Counter isDark={isDark} />
      <Timer isDark={isDark} />
      <FlatList key={columns} data={products} numColumns={columns} keyExtractor={(item) => item.id} renderItem={({ item: { title, price, image, description } }) => <ProductCard title={title} price={price} image={image} description={description} isDark={isDark} />} contentContainerStyle={styles.products} />
      
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  light: {
    backgroundColor: "#FFFFFF",
    // color: "#000000"
  },

  dark: {
    backgroundColor: "#222222",
    // color: "#ffffff"
  },
  
  container: {
    flex: 1,
    alignItems: "center",
    padding: 16,
    gap: 20,
  },

  products: {
    alignItems: "center",
    width: "100%",
    gap: 10
  }
});
