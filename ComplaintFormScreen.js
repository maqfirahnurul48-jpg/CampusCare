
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

export default function ComplaintFormScreen({
  complaintType,
  onBack,
  onSubmit,
}) {
  const [category, setCategory] = useState('');
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [location, setLocation] = useState('');

  const isPersonal = complaintType === 'Pribadi';

  const categories = isPersonal
    ? [
        'Email dan Akun Kampus',
        'SIAKAD dan KRS',
        'Layanan Akademik',
        'Administrasi',
        'Lainnya',
      ]
    : [
        'Fasilitas Ruangan',
        'Wi-Fi dan Internet',
        'Kebersihan',
        'Keamanan dan Lingkungan',
        'Lainnya',
      ];

  const handleSubmit = () => {
    if (!category || !title.trim() || !description.trim()) {
      Alert.alert(
        'Perhatian',
        'Silakan lengkapi kategori, judul, dan deskripsi pengaduan.'
      );
      return;
    }

    if (!isPersonal && !location.trim()) {
      Alert.alert(
        'Perhatian',
        'Lokasi kejadian wajib diisi untuk pengaduan umum.'
      );
      return;
    }

    const complaintData = {
      type: complaintType,
      category,
      title: title.trim(),
      description: description.trim(),
      location: location.trim(),
    };

    onSubmit(complaintData);
  };

  return (
    <View style={styles.container}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.content}>

          {/* HEADER */}
          <View style={styles.header}>
            <TouchableOpacity
              style={styles.backButton}
              onPress={onBack}
            >
              <Text style={styles.backText}>‹</Text>
            </TouchableOpacity>

            <View>
              <Text style={styles.brandName}>CampusCare</Text>
              <Text style={styles.brandSubtitle}>
                Layanan Pengaduan Kampus
              </Text>
            </View>
          </View>

          {/* JUDUL */}
          <View style={styles.heading}>
            <Text style={styles.headingTitle}>
              Buat Pengaduan
            </Text>

            <Text style={styles.headingDescription}>
              Sampaikan masalah yang kamu alami agar dapat
              ditindaklanjuti oleh pihak kampus.
            </Text>
          </View>

          {/* JENIS PENGADUAN */}
          <View style={styles.typeCard}>
            <Text style={styles.typeLabel}>Jenis Pengaduan</Text>
            <Text style={styles.typeValue}>
              Pengaduan {complaintType}
            </Text>
          </View>

          {/* KATEGORI */}
          <Text style={styles.label}>Kategori Masalah *</Text>

          <View style={styles.categoryContainer}>
            {categories.map((item) => (
              <TouchableOpacity
                key={item}
                style={[
                  styles.categoryButton,
                  category === item && styles.categorySelected,
                ]}
                onPress={() => setCategory(item)}
              >
                <Text
                  style={[
                    styles.categoryText,
                    category === item && styles.categoryTextSelected,
                  ]}
                >
                  {item}
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          {/* JUDUL */}
          <Text style={styles.label}>Judul Pengaduan *</Text>

          <TextInput
            style={styles.input}
            placeholder="Contoh: Email mahasiswa tidak bisa dibuka"
            placeholderTextColor="#9AA8B5"
            value={title}
            onChangeText={setTitle}
          />

          {/* DESKRIPSI */}
          <Text style={styles.label}>Deskripsi Masalah *</Text>

          <TextInput
            style={[styles.input, styles.textArea]}
            placeholder="Jelaskan masalah yang kamu alami secara lengkap..."
            placeholderTextColor="#9AA8B5"
            value={description}
            onChangeText={setDescription}
            multiline
            textAlignVertical="top"
          />

          {/* LOKASI */}
          <Text style={styles.label}>
            Lokasi Kejadian {isPersonal ? '(Opsional)' : '*'}
          </Text>

          <TextInput
            style={styles.input}
            placeholder="Contoh: Gedung Fakultas, Ruang 302"
            placeholderTextColor="#9AA8B5"
            value={location}
            onChangeText={setLocation}
          />

          <Text style={styles.note}>
            * Kolom wajib diisi. Jangan mencantumkan password
            atau kode OTP dalam deskripsi pengaduan.
          </Text>

          {/* TOMBOL KIRIM */}
          <TouchableOpacity
            style={styles.submitButton}
            onPress={handleSubmit}
          >
            <Text style={styles.submitButtonText}>
              Kirim Pengaduan
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.cancelButton}
            onPress={onBack}
          >
            <Text style={styles.cancelText}>Kembali</Text>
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

  scrollContent: {
    flexGrow: 1,
    alignItems: 'center',
    padding: 16,
  },

  content: {
    width: '100%',
    maxWidth: 760,
  },

  header: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E1E9F0',
    padding: 14,
    marginBottom: 24,
    gap: 12,
  },

  backButton: {
    width: 38,
    height: 38,
    borderRadius: 10,
    backgroundColor: '#EAF2F8',
    justifyContent: 'center',
    alignItems: 'center',
  },

  backText: {
    fontSize: 27,
    color: '#173B57',
    marginTop: -4,
  },

  brandName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#173B57',
  },

  brandSubtitle: {
    fontSize: 10,
    color: '#718096',
    marginTop: 3,
  },

  heading: {
    marginBottom: 20,
  },

  headingTitle: {
    fontSize: 21,
    fontWeight: 'bold',
    color: '#173B57',
    marginBottom: 7,
  },

  headingDescription: {
    fontSize: 12,
    color: '#718096',
    lineHeight: 19,
  },

  typeCard: {
    backgroundColor: '#EAF2F8',
    borderRadius: 10,
    padding: 15,
    marginBottom: 22,
  },

  typeLabel: {
    fontSize: 11,
    color: '#718096',
    marginBottom: 5,
  },

  typeValue: {
    fontSize: 14,
    color: '#173B57',
    fontWeight: 'bold',
  },

  label: {
    fontSize: 13,
    fontWeight: '600',
    color: '#34495E',
    marginBottom: 9,
    marginTop: 5,
  },

  categoryContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 9,
    marginBottom: 17,
  },

  categoryButton: {
    borderWidth: 1,
    borderColor: '#DCE5ED',
    backgroundColor: '#FFFFFF',
    borderRadius: 9,
    paddingVertical: 11,
    paddingHorizontal: 13,
  },

  categorySelected: {
    backgroundColor: '#173B57',
    borderColor: '#173B57',
  },

  categoryText: {
    fontSize: 12,
    color: '#34495E',
  },

  categoryTextSelected: {
    color: '#FFFFFF',
    fontWeight: 'bold',
  },

  input: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#DCE5ED',
    borderRadius: 9,
    paddingHorizontal: 13,
    paddingVertical: 13,
    fontSize: 13,
    color: '#263746',
    marginBottom: 17,
  },

  textArea: {
    height: 125,
  },

  note: {
    fontSize: 11,
    color: '#718096',
    lineHeight: 18,
    marginBottom: 18,
  },

  submitButton: {
    backgroundColor: '#173B57',
    paddingVertical: 15,
    borderRadius: 9,
    alignItems: 'center',
  },

  submitButtonText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: 'bold',
  },

  cancelButton: {
    alignItems: 'center',
    padding: 14,
    marginBottom: 15,
  },

  cancelText: {
    color: '#3979A8',
    fontSize: 13,
    fontWeight: '600',
  },
});
