
import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
} from 'react-native';

export default function SelectComplaintScreen({ onBack, onSelect }) {
  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>

        {/* HEADER */}
        <View style={styles.header}>
          <TouchableOpacity onPress={onBack} style={styles.backButton}>
            <Text style={styles.backText}>‹</Text>
          </TouchableOpacity>

          <View>
            <Text style={styles.brand}>CampusCare</Text>
            <Text style={styles.subtitle}>Layanan Pengaduan Kampus</Text>
          </View>
        </View>

        {/* JUDUL */}
        <Text style={styles.title}>Pilih Jenis Pengaduan</Text>

        <Text style={styles.description}>
          Pilih kategori pengaduan yang sesuai dengan masalah
          yang ingin kamu laporkan.
        </Text>

        {/* PENGADUAN PRIBADI */}
        <TouchableOpacity
          style={styles.card}
          onPress={() => onSelect('Pribadi')}
        >
          <View style={styles.iconBox}>
            <Text style={styles.icon}>♙</Text>
          </View>

          <View style={styles.cardContent}>
            <Text style={styles.cardTitle}>Pengaduan Pribadi</Text>

            <Text style={styles.cardDescription}>
              Laporkan masalah yang kamu alami secara pribadi,
              seperti email mahasiswa, akun, atau layanan akademik.
            </Text>

            <Text style={styles.example}>
              Contoh: Kendala login akun mahasiswa.
            </Text>
          </View>

          <Text style={styles.arrow}>›</Text>
        </TouchableOpacity>

        {/* PENGADUAN UMUM */}
        <TouchableOpacity
          style={styles.card}
          onPress={() => onSelect('Umum')}
        >
          <View style={styles.iconBox}>
            <Text style={styles.icon}>⌂</Text>
          </View>

          <View style={styles.cardContent}>
            <Text style={styles.cardTitle}>Pengaduan Umum</Text>

            <Text style={styles.cardDescription}>
              Laporkan masalah fasilitas atau lingkungan kampus
              yang dapat mengganggu aktivitas bersama.
            </Text>

            <Text style={styles.example}>
              Contoh: AC rusak atau Wi-Fi kampus bermasalah.
            </Text>
          </View>

          <Text style={styles.arrow}>›</Text>
        </TouchableOpacity>

        <View style={styles.infoBox}>
          <Text style={styles.infoText}>
            Pastikan memilih jenis pengaduan yang sesuai agar
            laporan dapat ditangani dengan tepat.
          </Text>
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
    width: '100%',
    maxWidth: 850,
    alignSelf: 'center',
    padding: 20,
  },

  header: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    padding: 15,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E1E9F0',
    marginBottom: 28,
  },

  backButton: {
    width: 38,
    height: 38,
    borderRadius: 10,
    backgroundColor: '#EAF2F8',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },

  backText: {
    color: '#173B57',
    fontSize: 27,
  },

  brand: {
    color: '#173B57',
    fontSize: 16,
    fontWeight: 'bold',
  },

  subtitle: {
    color: '#718096',
    fontSize: 10,
    marginTop: 3,
  },

  title: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#173B57',
    marginBottom: 9,
  },

  description: {
    color: '#718096',
    fontSize: 13,
    lineHeight: 20,
    marginBottom: 24,
  },

  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#E1E9F0',
    padding: 18,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },

  iconBox: {
    width: 48,
    height: 48,
    borderRadius: 12,
    backgroundColor: '#EAF2F8',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 13,
  },

  icon: {
    color: '#173B57',
    fontSize: 25,
  },

  cardContent: {
    flex: 1,
  },

  cardTitle: {
    color: '#173B57',
    fontSize: 15,
    fontWeight: 'bold',
    marginBottom: 7,
  },

  cardDescription: {
    color: '#526575',
    fontSize: 12,
    lineHeight: 18,
  },

  example: {
    color: '#3979A8',
    fontSize: 11,
    marginTop: 9,
  },

  arrow: {
    color: '#3979A8',
    fontSize: 25,
    marginLeft: 8,
  },

  infoBox: {
    backgroundColor: '#EAF2F8',
    padding: 14,
    borderRadius: 10,
    marginTop: 5,
  },

  infoText: {
    color: '#526575',
    fontSize: 11,
    lineHeight: 18,
  },
});
