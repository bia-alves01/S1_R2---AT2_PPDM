import { useNavigation } from "@react-navigation/native";
import { ScrollView, Text, Image, Pressable, StyleSheet } from "react-native";

export default function Home() {
  const navigation = useNavigation();

  return (
    <ScrollView contentContainerStyle={styles.container}>

      <Image
        source={require('../../../assets/logo.png')}
        style={styles.logo}
      />

      <Text style={styles.titulo}>Cacau Nobre</Text>

      <Text style={styles.texto}>
        Chocolates artesanais feitos com qualidade e cuidado.
      </Text>

      <Pressable onPress={() => navigation.navigate('Produtos')}>
        <Text style={styles.botao}>Ver Produtos</Text>
      </Pressable>

      <Pressable onPress={() => navigation.navigate('Contato')}>
        <Text style={styles.botao}>Contato</Text>
      </Pressable>

    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    alignItems: 'center',
    backgroundColor: '#F5F1EB',
  },

  logo: {
    width: 150,
    height: 150,
    marginBottom: 10,
  },

  titulo: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#4B2C20',
    marginBottom: 10,
  },

  texto: {
    textAlign: 'center',
    marginBottom: 20,
    color: '#4B2C20',
  },

  botao: {
    marginTop: 10,
    color: '#4B2C20',
    fontWeight: 'bold',
  },
});