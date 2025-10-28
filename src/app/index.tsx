import { Text, View, StyleSheet, TextInput, TouchableOpacity, FlatList, KeyboardAvoidingView, Keyboard, ImageBackground } from "react-native";
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import AntDesign from '@expo/vector-icons/AntDesign';
import React, { useEffect, useState } from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import { Checkbox } from 'expo-checkbox';
import { ListaAFazer, TaskType, } from "../componets/ListaAFazer/ListaAFazer";
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function Index() {

  const [AFazer, setAFazer] = useState<TaskType[]>([]);
  const [AFazerantigo, setAFazerAntigo] = useState<TaskType[]>([]);
  const [AFazerTexto, setAFazerTexto] = useState<string>("");
  const [buscar, setBuscar] = useState<string>("");


  useEffect(() => {
    carregarAFazer();
  }, []);


  const adicionarAFazer = async () => {
    try {
      if (!AFazerTexto.trim()) return;

      const novoAFazer = {
        id: Math.random(),
        title: AFazerTexto,
        done: false,
      };

      const novaLista = [novoAFazer, ...AFazer];
      setAFazer(novaLista);
      setAFazerAntigo(novaLista);
      await AsyncStorage.setItem('@AFazer', JSON.stringify(novaLista));
      setAFazerTexto('');
      Keyboard.dismiss();
    } catch (error) {
      console.error("Erro ao adicionar tarefa:", error);
    }
  };


  const carregarAFazer = async () => {
    try {
      const dados = await AsyncStorage.getItem('@AFazer');
      if (dados !== null) {
        setAFazer(JSON.parse(dados));
        setAFazerAntigo(JSON.parse(dados));
      }
    } catch (error) {
      console.error("Erro ao carregar tarefas:", error);
    }
  };

  const deletarAFazer = async (id: number) => {
    try {
      const novaLista = AFazer.filter((item) => item.id !== id);
      await AsyncStorage.setItem('@AFazer', JSON.stringify(novaLista));
      setAFazer(novaLista);
      setAFazerAntigo(novaLista);
    } catch (error) {
      console.error("Erro ao deletar tarefa:", error);
    }
  };

  const feitoAFazer = async (id: number) => {
    try {
      const novaLista = AFazer.map((AFazer) => {
        if (AFazer.id === id) {
          AFazer.done = !AFazer.done;
        }
        return AFazer;
      });
      await AsyncStorage.setItem('@AFazer', JSON.stringify(novaLista));
      setAFazer(novaLista);
      setAFazerAntigo(novaLista);
    } catch (error) {
      console.error("Erro ao atualizar tarefa:", error);
    }
  };

  const buscarAFazer = (query: string) => {
    if (query.trim() === "") {
      setAFazer(AFazerantigo);
      return;
    }
    const listaFiltrada = AFazer.filter((AFazer) =>
      AFazer.title.toLowerCase().includes(query.toLowerCase())
    );
    setAFazer(listaFiltrada);
  };

  useEffect(() => {
    buscarAFazer(buscar);
  }, [buscar]);

  return (
    <SafeAreaView style={styles.container}>
      {/* Fundo */}
      <ImageBackground
        source={require('../../assets/images/fundo.jpg')}
        style={styles.background}
        imageStyle={{ opacity: 0.2 }}
      />

      {/* Conteúdo */}
      <View style={styles.innerContainer}>
        {/* Título */}
        <Text style={styles.titulo}>Confeitaria Rayanne Grunes – A Fazeres</Text>

        {/* Barra de pesquisa */}
        <View style={styles.searchBox}>
          <MaterialIcons name="search" size={24} color="black" />
          <TextInput
            placeholder="Buscar..."
            value={buscar}
            onChangeText={setBuscar}
            style={styles.searchBoxInput}
            clearButtonMode="always"
          />
        </View>

        {/* Lista de tarefas */}
        <View style={styles.content}>
          <FlatList
            data={AFazer}
            keyExtractor={item => item.id.toString()}
            renderItem={({ item }) => <ListaAFazer AFazer={item} deletarAFazer={deletarAFazer} feitoAFazer={feitoAFazer} />}
          />
        </View>

        {/* Barra de adicionar tarefas */}
        <KeyboardAvoidingView style={styles.barraAdd} behavior="padding" keyboardVerticalOffset={40}>
          <TextInput
            value={AFazerTexto}
            onChangeText={setAFazerTexto}
            style={styles.input}
            placeholder="Adicionar nova tarefa..."
            placeholderTextColor="black"
          />
          <TouchableOpacity onPress={adicionarAFazer} style={styles.button}>
            <AntDesign name="plus" size={24} color="black" />
          </TouchableOpacity>
        </KeyboardAvoidingView>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  background: {
    position: 'absolute',
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  innerContainer: {
    flex: 1,
    width: '100%',
    paddingHorizontal: 30,
    paddingVertical: 30,
  },
  titulo: {
    color: "white",
    fontSize: 24,
    marginBottom: 20,
    fontWeight: "bold",
    backgroundColor: "#D99AB1",
    borderRadius: 10,
  },
  searchBox: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    borderWidth: 1,
    borderColor: "purple",
    borderRadius: 20,
    padding: 10,
    marginBottom: 20,
    width: "100%",

  },
  searchBoxInput: {
    flex: 1,
    color: "black",
  },
  content: {
    backgroundColor: "#FEB7C3",
    flex: 1,
    width: "100%",
    borderRadius: 20,
    padding: 20,
    gap: 20,
    elevation: 5,

  },
  barraAdd: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    marginTop: 20,
    width: "100%",
  },
  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: "#D99AB1",
    borderRadius: 3,
    padding: 10,
    color: "black",
  },
  button: {
    backgroundColor: "#D99AB1",
    borderRadius: 3,
    padding: 8,
  },

});
