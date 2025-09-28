import React, { useState } from 'react';
import { View, Text, StyleSheet, Image, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import * as ImagePicker from 'expo-image-picker';
import { Picker } from '@react-native-picker/picker';
import { MaterialIcons } from '@expo/vector-icons';

export default function InputScreen({ navigation }) {
  const [image, setImage] = useState(null);
  const [answers, setAnswers] = useState({});

  const questions = [
    { id: 1, text: "How long have you had this skin condition?", options: ["<1 week", "1-4 weeks", "1+ month"] },
    { id: 2, text: "Is the affected area itchy?", options: ["Yes", "No"] },
    { id: 3, text: "Is there pain?", options: ["Yes", "No"] },
    { id: 4, text: "Do you have a family history of skin conditions?", options: ["Yes", "No", "Not sure"] },
    { id: 5, text: "Has it spread over time?", options: ["Yes", "No"] },
  ];

  const pickImage = async () => {
    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      quality: 1,
    });
    if (!result.canceled) setImage(result.assets[0].uri);
  };

  const takePhoto = async () => {
    let result = await ImagePicker.launchCameraAsync({ quality: 1 });
    if (!result.canceled) setImage(result.assets[0].uri);
  };

  const handleSubmit = () => {
    if (!image) return alert("Please upload or take a photo first.");
    navigation.navigate('Transition', { image, answers });
  };

  return (
    <SafeAreaView style={styles.safe}>

      <View style={styles.banner}>
        <Image 
          source={require('../assets/dashboard_logo.png')}
          style={{ width: 360, height: 150 }} 
          resizeMode="contain"
        />
      </View>
      
      <ScrollView contentContainerStyle={styles.container}>

        <Text style={styles.title}>Upload or Take a Photo</Text>

        <View style={styles.buttonRow}>
          <TouchableOpacity style={styles.iconButton} onPress={pickImage}>
            <MaterialIcons name="photo-library" size={24} color="#fff" />
            <Text style={styles.iconButtonText}>Gallery</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.iconButton} onPress={takePhoto}>
            <MaterialIcons name="camera-alt" size={24} color="#fff" />
            <Text style={styles.iconButtonText}>Camera</Text>
          </TouchableOpacity>
        </View>

        {image && <Image source={{ uri: image }} style={styles.preview} />}

        <Text style={styles.subtitle}>Answer the questions:</Text>

        {questions.map(q => (
          <View key={q.id} style={styles.questionCard}>
            <Text style={styles.questionText}>{q.text}</Text>
            <View style={styles.pickerWrapper}>
              <Picker
                selectedValue={answers[q.id]}
                onValueChange={(val) => setAnswers({ ...answers, [q.id]: val })}
              >
                <Picker.Item label="Select an answer..." value={null} />
                {q.options.map((opt, idx) => <Picker.Item label={opt} value={opt} key={idx} />)}
              </Picker>
            </View>
          </View>
        ))}

        <TouchableOpacity style={styles.submitButton} onPress={handleSubmit}>
          <Text style={styles.submitText}>Submit</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#ADE4E2' },
  banner: { backgroundColor: '#fffdfa', alignItems: 'center', paddingVertical: 15 },
  container: { padding: 20, paddingBottom: 40 },
  title: { fontSize: 26, fontFamily: 'Ginger', fontWeight: 'bold', color: '#212121', marginBottom: 15 },
  subtitle: { fontSize: 18, fontFamily: 'Helvetica', marginVertical: 15, color: '#212121' },
  buttonRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 15 },
  iconButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#0ABAB5',
    padding: 12,
    borderRadius: 12,
    flex: 1,
    marginHorizontal: 5
  },
  iconButtonText: { color: '#fff', fontSize: 16, marginLeft: 8, fontWeight: 'bold', fontFamily: 'Helvetica' },
  preview: { width: '100%', height: 220, marginVertical: 15, borderRadius: 12, borderWidth: 1, borderColor: '#ADE4E2' },
  questionCard: {
    backgroundColor: '#FAFAFA',
    padding: 15,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: '#ADE4E2',
  },
  questionText: { fontSize: 16, marginBottom: 8, color: '#212121', fontFamily: 'Helvetica' },
  pickerWrapper: { borderWidth: 1, borderColor: '#ADE4E2', borderRadius: 8 },
  submitButton: {
    backgroundColor: '#0ABAB5',
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 20
  },
  submitText: { color: '#fff', fontWeight: 'bold', fontSize: 18, fontFamily: 'Ginger' }
});
