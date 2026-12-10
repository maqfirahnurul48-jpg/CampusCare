
import React from 'react';
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

export default function ComplaintDetailScreen({ complaint, onBack }) {
  if (!complaint) {
    return (
      <View style={styles.container}>
        <Text>Data pengaduan tidak ditemukan.</Text>
        <TouchableOpacity onPress={onBack}>
          <Text style={styles.backText}>Kembali</Text>
        </TouchableOpacity>
      </View>
    );
  }

  const history = Array.isArray(complaint.history)
    ? complaint.history
    : [];

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        <TouchableOpacity onPress={onBack}>
          <Text style={styles.backText}>‹ Kembali</Text>
        </TouchableOpacity>

        <Text style={styles.pageTitle}>Detail Pengaduan</Text>
        <Text style={styles.subtitle}>
          Informasi lengkap pengaduan kamu.
        </Text>

        <View style={styles.card}>
          <Text style={styles.label}>Nomor Pengaduan</Text>
          <Text style={styles.value}>{complaint.code}</Text>

          <View style={styles.divider} />

          <Text style={styles.label}>Judul Pengaduan</Text>
          <Text style={styles.value}>{complaint.title}</Text>

          <View style={styles.divider} />

          <Text style={styles.label}>Tanggal</Text>
          <Text style={styles.value}>{complaint.date}</Text>

          <View style={styles.divider} />

          <Text style={styles.label}>Jenis Pengaduan</Text>
          <Text style={styles.value}>{complaint.type}</Text>

          <View style={styles.divider} />

          <Text style={styles.label}>Status</Text>
          <Text style={styles.status}>{complaint.status}</Text>

          {complaint.description ? (
            <>
              <View style={styles.divider} />
              <Text style={styles.label}>Deskripsi</Text>
              <Text style={styles.description}>
                {complaint.description}
              </Text>
            </>
          ) : null}
        </View>

        <Text style={styles.historyTitle}>Riwayat Status</Text>
        <Text style={styles.historySubtitle}>
          Pantau perkembangan pengaduan kamu.
        </Text>

        <View style={styles.card}>
          {history.length > 0 ? (
            history.map((item, index) => (
              <View style={styles.historyItem} key={item.id || index}>
                <View style={styles.historyMarker}>
                  <View style={styles.historyDot} />
                  {index !== history.length - 1 && (
                    <View style={styles.historyLine} />
                  )}
                </View>

                <View style={styles.historyContent}>
                  <Text style={styles.historyStatus}>
                    {item.status}
                  </Text>

                  <Text style={styles.historyNote}>
                    {item.note || 'Status pengaduan diperbarui.'}
                  </Text>

                  <Text style={styles.historyDate}>
                    {item.created_at
                      ? new Date(item.created_at).toLocaleString('id-ID')
                      : ''}
                  </Text>
                </View>
              </View>
            ))
          ) : (
            <Text style={styles.emptyHistory}>
              Belum ada riwayat status yang tersedia.
            </Text>
          )}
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
    width: '100%',
    maxWidth: 760,
    alignSelf: 'center',
    padding: 20,
  },
  backText: {
    color: '#3979A8',
    fontSize: 14,
    fontWeight: 'bold',
    marginBottom: 22,
  },
  pageTitle: {
    color: '#173B57',
    fontSize: 23,
    fontWeight: 'bold',
  },
  subtitle: {
    color: '#718096',
    fontSize: 13,
    marginTop: 6,
    marginBottom: 22,
  },
  card: {
    backgroundColor: '#FFFFFF',
    padding: 20,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E1E9F0',
    marginBottom: 22,
  },
  label: {
    color: '#718096',
    fontSize: 12,
    marginBottom: 7,
  },
  value: {
    color: '#263746',
    fontSize: 14,
    fontWeight: '600',
  },
  status: {
    color: '#3979A8',
    fontSize: 14,
    fontWeight: 'bold',
  },
  description: {
    color: '#263746',
    fontSize: 13,
    lineHeight: 21,
  },
  divider: {
    height: 1,
    backgroundColor: '#E8EEF3',
    marginVertical: 16,
  },
  historyTitle: {
    color: '#173B57',
    fontSize: 18,
    fontWeight: 'bold',
  },
  historySubtitle: {
    color: '#718096',
    fontSize: 13,
    marginTop: 5,
    marginBottom: 15,
  },
  historyItem: {
    flexDirection: 'row',
    minHeight: 75,
  },
  historyMarker: {
    width: 22,
    alignItems: 'center',
  },
  historyDot: {
    width: 11,
    height: 11,
    borderRadius: 6,
    backgroundColor: '#3979A8',
    marginTop: 4,
  },
  historyLine: {
    width: 2,
    flex: 1,
    backgroundColor: '#D5E2EC',
    marginTop: 4,
  },
  historyContent: {
    flex: 1,
    paddingLeft: 12,
    paddingBottom: 20,
  },
  historyStatus: {
    color: '#263746',
    fontSize: 14,
    fontWeight: 'bold',
  },
  historyNote: {
    color: '#526477',
    fontSize: 13,
    marginTop: 5,
    lineHeight: 20,
  },
  historyDate: {
    color: '#8996A5',
    fontSize: 11,
    marginTop: 6,
  },
  emptyHistory: {
    color: '#718096',
    fontSize: 13,
    textAlign: 'center',
    paddingVertical: 12,
  },
});
