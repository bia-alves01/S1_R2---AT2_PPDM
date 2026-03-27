import { StatusBar } from 'expo-status-bar';
import { Pressable, StyleSheet, Text, TextInput, KeyboardAvoidingView, ScrollView, Platform, Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';

export default function Home() {
  const navigation = useNavigation();

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        <ScrollView
          contentContainerStyle={styles.container}
          keyboardShouldPersistTaps='handled'
        >
        <Image
          source={require('../../../assets/logo.png')}
          style={styles.logo}
        />

          <Text>Cacau Nobre: O Luxo do Chocolate Artesanal
            A Cacau Nobre une sofisticação e tradição para criar chocolates de origem premium. Com um processo de produção 100% artesanal, a marca transforma amêndoas selecionadas em experiências sensoriais únicas, priorizando a pureza do cacau e o equilíbrio de sabores.

            Essência: Sabor autêntico, feito à mão e sem excessos industriais.

            Diferencial: Textura aveludada e ingredientes nobres de alta qualidade.

            Propósito: Transformar o consumo de chocolate em um momento de prazer refinado e memorável.</Text>
          <StatusBar style="auto" />

          <Pressable
            style={styles.button}
            onPress={() => navigation.navigate('Sobre')}
          >
          </Pressable>

        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  logo: {
    width: '100%',
    height: 300,
    resizeMode: 'contain',
    borderRadius: 1000
  },
  input: {
    borderWidth: 1,
    borderColor: '#d0d7de',
    backgroundColor: '#fafafa',
    borderRadius: 10,
    padding: 10,
    width: '95%',
    marginTop: 10,
  },
  button: {
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#754b14',
    marginTop: 25,
    borderRadius: 10,
    height: 48,
    width: '95%',
  },
});