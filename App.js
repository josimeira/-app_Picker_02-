import React, { useState } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity, Image, ScrollView } from 'react-native';
import { Picker } from '@react-native-picker/picker';

// --- COMPONENTE DE CABEÇALHO ---
const Cabecalho = () => (
  <View style={styles.containerCabecalho}>
    <Text style={styles.tituloHeader}></Text>
    <Text style={styles.descricaoHeader}>
     
    </Text>
  </View>
);

// --- COMPONENTE DE CONTEÚDO (A TELA DO APP) ---
const ConteudoApp = () => {
  const [nome, setNome] = useState('');
  const [lanche, setLanche] = useState('Batata Frita');
  const [observacao, setObservacao] = useState('');
  const [exibirResultado, setExibirResultado] = useState(false);

  // Links estáveis para o navegador do PC
  const lancheImagens = {
    'Batata Frita': 'https://cdn-icons-png.flaticon.com/512/1046/1046786.png',
    'Hambúrguer': 'https://cdn-icons-png.flaticon.com/512/3075/3075977.png',
    'Pizza': 'https://cdn-icons-png.flaticon.com/512/3595/3595455.png',
  };

  return (
    <View style={styles.telaCelular}>
      <Text style={styles.tituloApp}>Lanchonete App</Text>

      {/* Input de Nome */}
      <TextInput
        style={styles.input}
        placeholder="Digite seu nome"
        placeholderTextColor="#888"
        value={nome}
        onChangeText={setNome}
      />

      <Text style={styles.label}>Escolha seu lanche:</Text>
      
      {/* Picker de Lanches */}
      <View style={styles.pickerContainer}>
        <Picker
          selectedValue={lanche}
          onValueChange={(itemValue) => {
            setLanche(itemValue);
            setExibirResultado(false);
          }}
          style={styles.picker}
        >
          <Picker.Item label="Batata Frita" value="Batata Frita" />
          <Picker.Item label="Hambúrguer" value="Hambúrguer" />
          <Picker.Item label="Pizza" value="Pizza" />
        </Picker>
      </View>

      {/* Imagem Dinâmica */}
      <Image 
        source={{ uri: lancheImagens[lanche] }} 
        style={styles.imagem} 
      />

      {/* Input de Observações */}
      <TextInput
        style={[styles.input, styles.inputObs]}
        placeholder="Observações (ex: sem sal)"
        placeholderTextColor="#888"
        multiline
        value={observacao}
        onChangeText={setObservacao}
      />

      {/* Botão */}
      <TouchableOpacity 
        style={styles.botao} 
        onPress={() => setExibirResultado(true)}
      >
        <Text style={styles.textoBotao}>Fazer Pedido</Text>
      </TouchableOpacity>

      {/* Resultado do Pedido */}
      {exibirResultado && (
        <View style={styles.resultado}>
          <View style={styles.linhaSeparadora} />
          <Text style={styles.textoResultado}>Pedido de: {nome || "Cliente"}</Text>
          <Text style={styles.textoResultado}>Lanche: {lanche}</Text>
          <Text style={styles.textoResultado}>Obs: {observacao || "Nenhuma"}</Text>
        </View>
      )}
    </View>
  );
};

// --- COMPONENTE PRINCIPAL ---
export default function App() {
  return (
    <ScrollView style={styles.containerPrincipal} contentContainerStyle={{paddingBottom: 50}}>
      <Cabecalho />
      <ConteudoApp />
    </ScrollView>
  );
}

// --- ESTILIZAÇÃO (CONFORME A IMAGEM ORIGINAL) ---
const styles = StyleSheet.create({
  containerPrincipal: {
    flex: 1,
    backgroundColor: '#f0f0f0',
    paddingTop: 50,
  },
  containerCabecalho: {
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  tituloHeader: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#2c3e50',
  },
  descricaoHeader: {
    fontSize: 14,
    color: '#7f8c8d',
  },
  telaCelular: {
    backgroundColor: '#E6E6A3', // Cor amarela da imagem
    marginHorizontal: 30,
    padding: 20,
    borderRadius: 10,
    alignItems: 'center',
    elevation: 5,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 10,
  },
  tituloApp: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  input: {
    width: '100%',
    height: 40,
    backgroundColor: '#fff',
    borderRadius: 5,
    paddingHorizontal: 10,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: '#bdc3c7',
  },
  inputObs: {
    height: 60,
    textAlignVertical: 'top',
    paddingTop: 10,
  },
  label: {
    alignSelf: 'flex-start',
    marginBottom: 5,
    fontWeight: '500',
  },
  pickerContainer: {
    width: '100%',
    backgroundColor: '#fff',
    borderRadius: 5,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: '#bdc3c7',
  },
  picker: {
    width: '100%',
    height: 40,
  },
  imagem: {
    width: 120,
    height: 120,
    marginVertical: 15,
    resizeMode: 'contain',
  },
  botao: {
    backgroundColor: '#27ae60',
    paddingVertical: 12,
    paddingHorizontal: 30,
    borderRadius: 5,
    marginTop: 10,
  },
  textoBotao: {
    color: '#fff',
    fontWeight: 'bold',
  },
  resultado: {
    marginTop: 20,
    alignItems: 'center',
    width: '100%',
  },
  linhaSeparadora: {
    height: 1,
    backgroundColor: '#333',
    width: '100%',
    marginBottom: 10,
  },
  textoResultado: {
    fontSize: 16,
    color: '#333',
    marginBottom: 5,
  }
});