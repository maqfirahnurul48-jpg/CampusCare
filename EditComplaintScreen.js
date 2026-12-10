
import React, { useState } from 'react';
import {
  Alert,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';

export default function EditComplaintScreen({
  complaint,
  onBack,
  onSave,
}) {
  const [title, setTitle] = useState(complaint?.title || '');
  const [description, setDescription] = useState(
    complaint?.description || ''
  );

  const handleSave = () => {
    if (!title.trim() || !description.trim()) {
      Alert.alert(
        'Perhatian',
        'Judul dan deskripsi pengaduan wajib diisi.'
      );
      return;
    }

    onSave({
      ...complaint,
      title: title.trim(),
      description: description.trim(),
    });
  };

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={onBack}
        >
          <Text style={styles.backText}>‹ Kembali</Text>
        </TouchableOpacity>

        <View style={styles.card}>
          <Text style={styles.brand}>CampusCare</Text>
          <Text style={styles.heading}>Edit Pengaduan</Text>
          <Text style={styles.subtitle}>
            Perbarui informasi pengaduan kamu.
          </Text>

          <Text style={styles.label}>Nomor Pengaduan</Text>
          <Text style={styles.code}>{complaint?.code}</Text>

          <Text style={styles.label}>Judul Pengaduan</Text>
          <TextInput
            style={styles.input}
            value={title}
            onChangeText={setTitle}
            placeholder="Masukkan judul pengaduan"
            maxLength={100}
          />

          <Text style={styles.label}>Deskripsi Pengaduan</Text>
          <TextInput
            style={styles.textArea}
            value={description}
            onChangeText={setDescription}
            placeholder="Jelaskan masalah yang dialami"
            multiline
            textAlignVertical="top"
          />

          <TouchableOpacity
            style={styles.saveButton}
            onPress={handleSave}
          >
            <Text style={styles.saveButtonText}>
              Simpan Perubahan
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.cancelButton}
            onPress={onBack}
          >
            <Text style={styles.cancelButtonText}>
              Batal
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F2F7FB',
  },

  content: {
    flexGrow: 1,
    alignItems: 'center',
    padding: 20,
  },

  backButton: {
    width: '100%',
    maxWidth: 650,
    marginBottom: 20,
  },

  backText: {
    color: '#3979A8',
    fontSize: 14,
    fontWeight: 'bold',
  },

  card: {
    width: '100%',
    maxWidth: 650,
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    padding: 24,
    borderWidth: 1,
    borderColor: '#E1E9F0',
  },

  brand: {
    color: '#3979A8',
    fontSize: 13,
    fontWeight: 'bold',
    marginBottom: 15,
  },

  heading: {
    color: '#173B57',
    fontSize: 22,
    fontWeight: 'bold',
  },

  subtitle: {
    color: '#718096',
    fontSize: 12,
    marginTop: 7,
    marginBottom: 25,
  },

  label: {
    color: '#34495E',
    fontSize: 13,
    fontWeight: 'bold',
    marginBottom: 9,
  },

  code: {
    color: '#3979A8',
    fontSize: 13,
    fontWeight: 'bold',
    marginBottom: 22,
  },

  input: {
    borderWidth: 1,
    borderColor: '#DCE5ED',
    borderRadius: 9,
    padding: 13,
    fontSize: 13,
    color: '#263746',
    marginBottom: 20,
  },

  textArea: {
    minHeight: 130,
    borderWidth: 1,
    borderColor: '#DCE5ED',
    borderRadius: 9,
    padding: 13,
    fontSize: 13,
    color: '#263746',
    marginBottom: 22,
  },

  saveButton: {
    backgroundColor: '#173B57',
    padding: 14,
    borderRadius: 9,
    alignItems: 'center',
  },

  saveButtonText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 13,
  },

  cancelButton: {
    padding: 13,
    alignItems: 'center',
    marginTop: 5,
  },

  cancelButtonText: {
    color: '#718096',
    fontWeight: 'bold',
    fontSize: 13,
  },
});
