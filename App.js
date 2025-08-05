import { StatusBar } from 'expo-status-bar';
import {Image, ScrollView, StyleSheet, Text, View} from 'react-native';

export default function App() {
  return (
    <ScrollView style={styles.fundo}>

        <View style={styles.caixaa}>
            <Text style={styles.tituloss}>CURRÍCULO</Text>
        </View>

      <Image
          source={require('./assets/images-removebg-preview.png')}
          style={styles.imagem}></Image>

        <View style={styles.caixa}>
            <Text style={styles.titulos}>Lívia Gomes de Carvalho</Text>
            <Text style={styles.textos}>📍 Piacatu – SP</Text>
            <Text style={styles.textos}>📧gomeslivicra@gmail.com</Text>
            <Text style={styles.textos}>(18)996570755</Text>
            <Text style={styles.textos}>17 anos</Text>
        </View>

        <View style={styles.caixa}>
            <Text style={styles.titulos}>💡 Habilidades</Text>
            <Text style={styles.textos}>Ótima comunicação interpessoal, facilidade para trabalhar em equipe,
                grande conhecimento em redes sociais e mídias digitais, interesse e iniciativa na área de tecnologia</Text>
        </View>

        <View style={styles.caixa}>
            <Text style={styles.titulos}>🎓 Formação Acadêmica</Text>
            <Text style={styles.textos}>Ensino Médio – SESI Samir Nakad Cursando o 3º ano – Conclusão prevista: 2025</Text>
            <Text style={styles.textos}>Curso Técnico em Desenvolvimento de Sistemas – SENAI “Avak Bedouian”
                Cursando</Text>
        </View>


      <StatusBar style="auto" />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
  },

  textos: {
    color: 'black',
    fontSize: 20,
    paddingLeft: 10,
  },

  titulos: {
    color: 'black',
    fontSize: 18,
    fontWeight: 'bold',
      paddingLeft: 10,
      marginTop: 10,
  },

    tituloss: {
        color: '#79C3AA',
        fontSize: 30,
        fontWeight: 'bold',
        paddingLeft: 10,
        marginTop: 10,
        alignSelf: 'center',
    },

    caixaa: {
        backgroundColor: 'black',
        borderRadius: 15,
        marginLeft: 100,
        marginRight: 100,
        marginBottom: 15,
        marginTop: 20,
    },


  imagem: {
    width: '200',
    height: '200',
    resizeMode: 'cover',
      alignSelf: 'center',
  },
    fundo: {
      backgroundColor: '#fbf6d0',
   },

    caixa: {
      backgroundColor: '#79C3AA',
        borderRadius: 15,
        marginLeft: 15,
        marginRight: 15,
        marginBottom: 15,
    }

});
