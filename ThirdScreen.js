import React from 'react';
import { View, Text, StyleSheet, Image, ScrollView, Linking, TouchableOpacity } from 'react-native';

export default function ThirdScreen() {
  const filme = {
    titulo: 'The Batman (2022)',
    imagem: 'https://wallpapers.com/images/hd/batman-in-sunset-movie-h543s9m6ne5hiq4k.jpg',
    descricao: 'á que foram questionar Martin Scorsese sobre os filmes da Marvel, podiam agora perguntar o que ele acha de ser homenageado pelos filmes da DC. Coringa (2019) de Todd Phillips reedita O Rei da Comédia (1982) de Scorsese, e agora The Batman de Matt Reeves parafraseia Taxi Driver (1976). Incógnito, Bruce Wayne circula à noite na chuva com sua moto reclamando em off do estado de Gotham City, com o mesmo ranço com que o protofascista Travis Bickle pedia “uma chuva de verdade para lavar embora toda a escória das ruas. Trata-se da primeira cena de Robert Pattinson no papel, neste filme que reapresenta o personagem em seu “Ano 2” de carreira; o Batman já tem a confiança do tenente James Gordon (Jeffrey Wright) mas visivelmente é o órfão crescido que aderiu ao vigilantismo para ventilar seus ressentimentos. Qual é a consequência de começar uma história evocando Taxi Driver, talvez o filme americano mais famoso a transitar problematicamente na linha fina entre acusar o reacionarismo e abraçá-lo? É um gesto muito forte da parte de Reeves, uma moldura ideológica que o filme impõe para si e que vai defini-lo até o desfecho, quase três horas depois.',
    trailer: 'https://www.youtube.com/watch?v=NLOp_6uPccQ',
  };

  const abrirTrailer = () => {
    Linking.openURL(filme.trailer);
  };

  return (
    <ScrollView style={styles.container}>
      <Image source={{ uri: filme.imagem }} style={styles.poster} />

      <Text style={styles.titulo}>{filme.titulo}</Text>

      <Text style={styles.descricao}>{filme.descricao}</Text>

      <TouchableOpacity style={styles.botao} onPress={abrirTrailer}>
        <Text style={styles.botaoTexto}> Assistir Trailer</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#111',
    padding: 20,
  },
  poster: {
    width: '100%',
    height: '350%',
    borderRadius: 10,
    marginBottom: 20,
    alignItems: 'center',
    justifyContent: 'center'
  },
  titulo: {
    color: '#fff',
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  descricao: {
    color: '#ccc',
    fontSize: 16,
    marginBottom: 20,
    lineHeight: 22,
  },
  botao: {
    backgroundColor: '#E50914',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
  },
  botaoTexto: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
});
