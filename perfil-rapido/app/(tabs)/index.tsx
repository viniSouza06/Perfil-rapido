import React, { useState } from 'react';
import { 
  StyleSheet, 
  Text, 
  View, 
  TextInput, 
  Image, 
  TouchableOpacity, 
  Alert,
  SafeAreaView 
} from 'react-native';

export default function App() {
  const [nome, setNome] = useState('');
  const [toggleFoto, setToggleFoto] = useState(true);

  const foto1 = 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=400';
  const foto2 = 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400';

  const handleSalvar = () => {
    if (nome.trim() === '') {
      Alert.alert("Erro", "Por favor, digite um nome.");
    } else {
      Alert.alert("Perfil Salvo", `O nome "${nome}" foi atualizado com sucesso!`);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Image 
          source={{ uri: toggleFoto ? foto1 : foto2 }} 
          style={styles.profileImage}
          resizeMode="cover"
        />
        <TouchableOpacity 
          style={styles.changeBtn} 
          onPress={() => setToggleFoto(!toggleFoto)}
        >
          <Text style={styles.changeBtnText}>Alternar Foto</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.inputSection}>
        <Text style={styles.label}>Nome do Usuário:</Text>
        <TextInput
          style={styles.input}
          placeholder="Digite seu nome aqui..."
          value={nome}
          onChangeText={setNome}
        />
      </View>

      <TouchableOpacity style={styles.saveButton} onPress={handleSalvar}>
        <Text style={styles.saveButtonText}>SALVAR PERFIL</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F7FA',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 50,
  },
  header: {
    alignItems: 'center',
    marginTop: 20,
  },
  profileImage: {
    width: 150,
    height: 150,
    borderRadius: 75,
    borderWidth: 3,
    borderColor: '#4A90E2',
  },
  changeBtn: {
    marginTop: 10,
    padding: 8,
  },
  changeBtnText: {
    color: '#4A90E2',
    fontWeight: 'bold',
  },
  inputSection: {
    width: '85%',
  },
  label: {
    fontSize: 16,
    color: '#333',
    marginBottom: 8,
    fontWeight: '600',
  },
  input: {
    backgroundColor: '#FFF',
    height: 50,
    borderWidth: 1,
    borderColor: '#DDD',
    borderRadius: 10,
    paddingHorizontal: 15,
    fontSize: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    elevation: 2,
  },
  saveButton: {
    backgroundColor: '#4A90E2',
    width: '85%',
    height: 55,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
  },
  saveButtonText: {
    color: '#FFF',
    fontSize: 18,
    fontWeight: 'bold',
    letterSpacing: 1,
  },
});