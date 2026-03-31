import { useNavigation } from "@react-navigation/native";
import { ScrollView, Text, Pressable, StyleSheet, View } from "react-native";

export default function Contato() {
  const navigation = useNavigation();

  return (
    <ScrollView contentContainerStyle={styles.container}>
      
      <Text style={styles.titulo}>Contato</Text>

      <View style={styles.card}>
        <Text><Text style={styles.bold}>E-mail:</Text> contato@cacaunobre.com.br</Text>
        <Text><Text style={styles.bold}>Telefone:</Text> (11) 98765-4321</Text>
        <Text><Text style={styles.bold}>CNPJ:</Text> 12.345.678/0001-90</Text>
        <Text><Text style={styles.bold}>Endereço:</Text> Av. das Amêndoas, 1000</Text>
        <Text><Text style={styles.bold}>Horário:</Text> 09h às 20h</Text>
      </View>

      <Pressable onPress={() => navigation.navigate('Home')}>
        <Text style={styles.botao}>Home</Text>
      </Pressable>

      <Pressable onPress={() => navigation.navigate('Produtos')}>
        <Text style={styles.botao}>Produtos</Text>
      </Pressable>
      
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    alignItems: 'center',
  },

  titulo: {
    fontWeight: 'bold',
    marginBottom: 10,
  },

  card: {
    width: '100%',
    marginBottom: 20,
  },

  bold: {
    fontWeight: 'bold',
  },

  botao: {
    marginTop: 10,
    color: '#472702',
    fontWeight: 'bold',
  },
});