import { useNavigation } from "@react-navigation/native";
import {
  ScrollView, Text, Image, Pressable,
  StyleSheet, View, Alert
} from "react-native";

export default function Produtos() {
  const navigation = useNavigation();

  return (
    <ScrollView contentContainerStyle={styles.container}>

      <Text style={styles.titulo}>Produtos</Text>

      {/* Produto 1 */}
      <View style={styles.card}>
        <Image source={require("../../../assets/logo.png")} style={styles.img} />
        <Text>Chocolate ao Leite</Text>
        <Text>R$ 28,90</Text>
        <Pressable onPress={() => Alert.alert("Adicionado")}>
          <Text style={styles.link}>Comprar</Text>
        </Pressable>
      </View>

      {/* Produto 2 */}
      <View style={styles.card}>
        <Image source={require("../../../assets/logo.png")} style={styles.img} />
        <Text>Chocolate 70%</Text>
        <Text>R$ 32,90</Text>
        <Pressable onPress={() => Alert.alert("Adicionado")}>
          <Text style={styles.link}>Comprar</Text>
        </Pressable>
      </View>

      {/* Produto 3 */}
      <View style={styles.card}>
        <Image source={require("../../../assets/logo.png")} style={styles.img} />
        <Text>Chocolate Branco</Text>
        <Text>R$ 26,90</Text>
        <Pressable onPress={() => Alert.alert("Adicionado")}>
          <Text style={styles.link}>Comprar</Text>
        </Pressable>
      </View>

      {/* Produto 4 */}
      <View style={styles.card}>
        <Image source={require("../../../assets/logo.png")} style={styles.img} />
        <Text>Chocolate com Avelã</Text>
        <Text>R$ 34,90</Text>
        <Pressable onPress={() => Alert.alert("Adicionado")}>
          <Text style={styles.link}>Comprar</Text>
        </Pressable>
      </View>

      {/* Produto 5 */}
      <View style={styles.card}>
        <Image source={require("../../../assets/logo.png")} style={styles.img} />
        <Text>Chocolate Meio Amargo</Text>
        <Text>R$ 30,90</Text>
        <Pressable onPress={() => Alert.alert("Adicionado")}>
          <Text style={styles.link}>Comprar</Text>
        </Pressable>
      </View>

      <Pressable onPress={() => navigation.navigate("Contato")}>
        <Text style={styles.link}>Contato</Text>
      </Pressable>

      <Pressable onPress={() => navigation.navigate("Home")}>
        <Text style={styles.link}>Home</Text>
      </Pressable>

    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    alignItems: "center",
    backgroundColor: "#F5F1EB",
  },

  titulo: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 10,
    color: "#4B2C20",
  },

  card: {
    width: "100%",
    padding: 10,
    marginBottom: 10,
    alignItems: "center",
    backgroundColor: "#FFF",
  },

  img: {
    width: 80,
    height: 80,
    marginBottom: 5,
  },

  link: {
    marginTop: 5,
    color: "#4B2C20",
    fontWeight: "bold",
  },
});