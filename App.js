import { StatusBar } from 'expo-status-bar';
import React from 'react';
import { StyleSheet, Text, View, Button, TextInput, Image, TouchableOpacity, FlatList} from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

const Stack = createNativeStackNavigator();


function ListaScreen({ navigation }) {
  const [contatos] = React.useState([
    { id: "1", nome: "Claudia Alves", texto: "Do more of what you love.", tempo: "3m ago", qtd: "3", foto: "https://i.pinimg.com/736x/5e/8b/a4/5e8ba4e4381b055a53fd6b78dbac64ff.jpg"},
    { id: "2", nome: "Dani Martinez", texto: "Do your own thing.", tempo: "5m ago", qtd: "1", foto: "https://tse4.mm.bing.net/th/id/OIP.jhS6oISSdR4Lj2iMWAu1JwHaDt?rs=1&pid=ImgDetMain&o=7&rm=3"},
    { id: "3", nome: "Kimberly Nguyen", texto: "Kindness is beautiful.", tempo: "1h ago", qtd: "2", foto: "https://i.pinimg.com/736x/5f/bb/e9/5fbbe9c0a860d1ac9388a6a51d135de6.jpg"},
    { id: "4", nome: "Mariana Napolitani", texto: "Live your purpose.", tempo: "2h ago", qtd: "1", foto: "https://tse1.mm.bing.net/th/id/OIP.kuJ5gjpIlaF2hDviMEQKiwHaEK?rs=1&pid=ImgDetMain&o=7&rm=3"},
    { id: "5", nome: "Olivia Wilson", texto: "You got this.", tempo: "5h ago", qtd: "", foto: "https://tse1.explicit.bing.net/th/id/OIP.aJGzc1JJmDJRCoKPtFU6PgHaHB?rs=1&pid=ImgDetMain&o=7&rm=3"},
    { id: "6", nome: "Rachelle Beaudry", texto: "You're wonderful.", tempo: "Yesterday", qtd: "", foto: "https://telltaletv.com/wp-content/uploads/2022/04/Jackie-Taylor-copy.jpg"},
    { id: "7", nome: "Soo Jin Ae", texto: "Keep it simple.", tempo: "Yesterday", qtd: "", foto: "https://tse1.mm.bing.net/th/id/OIP.DamXZvc4W3fUjO-WyTvpWgHaHa?rs=1&pid=ImgDetMain&o=7&rm=3"},
  ]);

  return (
    <View style={styles.screen}>

      <View style={styles.formaTop} />

      <TouchableOpacity style={styles.botaoMais}>
        <Image 
          source={{ uri: "https://static.vecteezy.com/system/resources/previews/013/606/822/original/blue-letter-illustration-on-a-white-background-free-vector.jpg"}} style={styles.icon}/>
      </TouchableOpacity>

      <View style={styles.header}>
        <Text style={styles.titulo}>Messages & Chat</Text>
        <View style={styles.linha} />
      </View>

      <View style={styles.subHeader}>
        <Text style={styles.subTitulo}>Mark all read</Text>
        <Text style={styles.subTitulo}>Sort by time ▼</Text>
      </View>

      <FlatList
        data={contatos}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ paddingBottom: 100 }}
        renderItem={({ item }) => (
          <View style={styles.card}>

            <Image
              source={{ uri: item.foto }}
              style={styles.avatar}
            />

            <View style={styles.textContainer}>
              <Text style={styles.nome}>{item.nome}</Text>
              <Text style={styles.texto}>{item.texto}</Text>
            </View>

            <View style={styles.rightSide}>
              {item.qtd !== "" && (
                <View style={styles.bolinha}>
                  <Text style={styles.bolinhaTexto}>{item.qtd}</Text>
                </View>
              )}
              <Text style={styles.tempo}>{item.tempo}</Text>
            </View>

          </View>
        )}
      />

      <View style={styles.bottomBar}>
        <View style={styles.iconContainer}>
          <Image 
          source={{ uri: "https://cdn-icons-png.flaticon.com/512/8631/8631451.png"}} style={styles.icon}/>
          <Text style={styles.iconText}>Home</Text>
        </View>

        <View style={styles.iconContainer}>
          <Image 
          source={{ uri: "https://img.freepik.com/vector-premium/icono-burbuja-chat-azul-es-simbolo-color-mensajes_53562-23272.jpg"}} style={styles.icon}/>
          <Text style={styles.iconText}>Chat</Text>
        </View>

        <View style={styles.iconContainer}>
          <Image 
          source={{ uri: "https://tse4.mm.bing.net/th/id/OIP.6_o99lXYXkJATdbq6XxIIgHaHa?rs=1&pid=ImgDetMain&o=7&rm=3"}} style={styles.icon}/>
          <Text style={styles.iconText}>Mail</Text>
        </View>

        <View style={styles.iconContainer}>
          <Image 
          source={{ uri: "https://tse3.mm.bing.net/th/id/OIP.kzxNoaDrzFMWZRQ75EUXIwHaF7?rs=1&pid=ImgDetMain&o=7&rm=3"}} style={styles.icon}/>
          <Text style={styles.iconText}>Profile</Text>
        </View>
      </View>

    </View>
  );
}

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name="Listar" component={ListaScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({

  screen: {
    flex: 1,
    backgroundColor: '#f2f2f2',
    paddingTop: 60,
  },

  formaTop: {
    position: 'absolute',
    top: -120,
    left: -120,
    width: 250,
    height: 250,
    backgroundColor: '#4a67a1',
    borderRadius: 200,
  },

  formaBottom: {
    position: 'absolute',
    bottom: -100,
    right: -100,
    width: 220,
    height: 220,
    backgroundColor: '#4a67a1',
    borderRadius: 200,
  },

  botaoMais: {
    position: 'absolute',
    top: 70,
    left: 35,
    width: 50,
    height: 50,
    borderRadius: 30,
    backgroundColor: '#fff',
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 4
  },

  mais: {
    fontSize: 30,
    color: '#4a67a1',
    fontWeight: 'bold'
  },

  header: {
    paddingHorizontal: 20,
  },

  titulo: {
    fontStyle: 'italic',
    fontSize: 28,
    fontWeight: '400',
    textAlign: 'right',
    color: '#2e2e2e'
  },

  linha: {
    height: 2,
    backgroundColor: '#4a67a1',
    marginTop: 15,
    width: '50%',
    alignSelf: 'flex-end'
  },

  subHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    marginTop: 25,
    marginBottom: 15
  },

  subTitulo: {
    fontSize: 14,
    color: '#444'
  },

  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    marginHorizontal: 20,
    marginVertical: 8,
    padding: 15,
    borderRadius: 12,
  },

  avatar: {
    width: 55,
    height: 55,
    borderRadius: 30,
    marginRight: 15
  },

  textContainer: {
    flex: 1
  },

  nome: {
    fontSize: 18,
    fontWeight: '600',
    color: '#2e2e2e'
  },

  texto: {
    fontSize: 14,
    color: '#777',
    marginTop: 4
  },

  bolinha: {
    width: 25,
    height: 25,
    borderRadius: 20,
    backgroundColor: '#4a67a1',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 5
  },

  bolinhaTexto: {
    color: '#fff',
    fontSize: 12,
    fontWeight: 'bold'
  },

  tempo: {
    fontSize: 12,
    color: '#999'
  },

  bottomBar: {
    position: 'absolute',
    bottom: 0,
    width: '100%',
    height: 80,
    backgroundColor: '#fff',
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    borderTopWidth: 1,
    borderTopColor: '#eee'
  },

  iconContainer: {
    alignItems: 'center'
  },

  icon: {
    width: 25,
    height: 25,
  },

  iconText: {
    fontSize: 12,
    marginTop: 4,
    color: '#4a67a1'
  }

});