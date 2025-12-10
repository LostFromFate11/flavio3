import { StatusBar } from 'expo-status-bar';
import { StyleSheet, TextInput, View, Image, Pressable, Text } from 'react-native';
import MyButton from './MyButton';
import MyText from './MyText';

export default function App() {
  
  return (
    <View style={styles.container}>

      <Pressable onPress={() => alert('Imagem clicada!')}>
        <Image source={require('./assets/netfli.png')}
          style={{ width: 400, height: 400 }} />
      </Pressable>


      <TextInput
        style={styles.input} placeholder="Login" ></TextInput>
      <input placeholder="Senha" type='password'
        style={styles.input}></input>
        <Pressable onPress={(TextInput = 0) => alert('Login realizado com sucesso!')}
      style={({ pressed }) => [
        styles.button,
        { backgroundColor: pressed ? '#8b0000' : '#ab0000' } // escurece ao pressionar
      ]}
    >
      <Text style={styles.text}>CONFIRMAR</Text>
    </Pressable>
 
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  input: {
    height: 40,
    opacity: 0.8,
    textAlign:'center',
    borderColor: '#ccc',
    borderWidth: 1,
    borderRadius: 5,
    paddingHorizontal: 10,
    marginBottom: 20,
    backgroundColor: '#ffF', // Cor de fundo da caixa de texto
    color: '#333', // Cor do texto digitado
    fontSize: 16,
  },
   button: {
    paddingVertical: 14,
    paddingHorizontal: 28,
    borderRadius: 25,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',         
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,            
    shadowRadius: 4,
    elevation: 6,                  
  },
  text: {
    color: '#ffffff',
    fontSize: 18,
    fontWeight: 'bold',
    letterSpacing: 1,
  },
  container: {
    flex: 1,
    backgroundColor: 'black',
    alignItems: 'center',
    justifyContent: 'center',
  }
});


