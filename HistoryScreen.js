
import React, { useState } from 'react';
import {
  Alert,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';

const getStatusStyle = (status) => {
  switch (status) {
    case 'Diproses':
      return { backgroundColor: '#FFF1C7', color: '#A66B00' };
    case 'Diverifikasi':
      return { backgroundColor: '#E5F0FA', color: '#3979A8' };
    case 'Dikirim':
      return { backgroundColor: '#F0EAFE', color: '#7952A3' };
    case 'Selesai':
      return { backgroundColor: '#DDF6E8', color: '#21834D' };
    case 'Ditolak':
      return { backgroundColor: '#FCE4E4', color: '#C0392B' };
    default:
      return { backgroundColor: '#EAF2F8', color: '#3979A8' };
  }
};

export default function HistoryScreen({
  onBack,
  onSelectComplaint,
  onEditComplaint,
  onDeleteComplaint,
  complaints = [],
}) {
  const [deleteItem, setDeleteItem] = useState(null);

  const handleEdit = (item) => {
    if (typeof onEditComplaint !== 'function') {
      Alert.alert('Error', 'Fungsi Edit belum terhubung di App.js.');
      return;
    }

    onEditComplaint(item);
  };

  const handleDelete = () => {
    if (!deleteItem) return;

    if (typeof onDeleteComplaint !== 'function') {
      Alert.alert('Error', 'Fungsi Hapus belum terhubung di App.js.');
      setDeleteItem(null);
      return;
    }

    onDeleteComplaint(deleteItem);
    setDeleteItem(null);
  };

  return (
    <View style={styles.container}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.content}>
          <View style={styles.header}>
            <Pressable style={styles.backButton} onPress={onBack}>
              <Text style={styles.backText}>‹</Text>
            </Pressable>

            <View>
              <Text style={styles.brandName}>CampusCare</Text>
              <Text style={styles.brandSubtitle}>
                Layanan Pengaduan Kampus
              </Text>
            </View>
          </View>

          <View style={styles.heading}>
            <Text style={styles.title}>Riwayat Pengaduan</Text>
            <Text style={styles.description}>
              Pantau semua pengaduan yang pernah kamu kirim.
            </Text>
          </View>

          <View style={styles.totalCard}>
            <Text style={styles.totalLabel}>Total Pengaduan</Text>
            <Text style={styles.totalNumber}>
              {complaints.length}
            </Text>
          </View>

          <Text style={styles.sectionTitle}>Daftar Pengaduan</Text>

          {complaints.length === 0 ? (
            <View style={styles.emptyCard}>
              <Text style={styles.emptyTitle}>
                Belum Ada Pengaduan
              </Text>
              <Text style={styles.emptyText}>
                Pengaduan yang kamu buat akan muncul di halaman ini.
              </Text>
            </View>
          ) : (
            complaints.map((item) => {
              const statusStyle = getStatusStyle(item.status);

              return (
                <View key={item.code || item.id} style={styles.complaintCard}>
                  <Pressable
                    style={styles.complaintInfo}
                    onPress={() => onSelectComplaint?.(item)}
                  >
                    <View style={styles.cardTop}>
                      <Text style={styles.ticketCode}>
                        {item.code}
                      </Text>

                      <View
                        style={[
                          styles.statusBadge,
                          { backgroundColor: statusStyle.backgroundColor },
                        ]}
                      >
                        <Text
                          style={[
                            styles.statusText,
                            { color: statusStyle.color },
                          ]}
                        >
                          {item.status}
                        </Text>
                      </View>
                    </View>

                    <Text style={styles.complaintTitle}>
                      {item.title}
                    </Text>

                    <View style={styles.cardBottom}>
                      <Text style={styles.infoText}>{item.date}</Text>
                      <Text style={styles.typeText}>
                        Pengaduan {item.type}
                      </Text>
                    </View>

                    <Text style={styles.detailHint}>
                      Lihat Detail ›
                    </Text>
                  </Pressable>

                  <View style={styles.actionContainer}>
                    <Pressable
                      style={({ pressed }) => [
                        styles.editButton,
                        pressed && styles.buttonPressed,
                      ]}
                      onPress={() => handleEdit(item)}
                    >
                      <Text style={styles.editButtonText}>Edit</Text>
                    </Pressable>

                    <Pressable
                      style={({ pressed }) => [
                        styles.deleteButton,
                        pressed && styles.buttonPressed,
                      ]}
                      onPress={() => setDeleteItem(item)}
                    >
                      <Text style={styles.deleteButtonText}>Hapus</Text>
                    </Pressable>
                  </View>
                </View>
              );
            })
          )}

          {deleteItem && (
            <View style={styles.confirmCard}>
              <Text style={styles.confirmTitle}>Hapus Pengaduan?</Text>
              <Text style={styles.confirmText}>
                Kamu yakin ingin menghapus "{deleteItem.title}"?
              </Text>

              <View style={styles.confirmActions}>
                <Pressable
                  style={styles.cancelButton}
                  onPress={() => setDeleteItem(null)}
                >
                  <Text style={styles.cancelText}>Batal</Text>
                </Pressable>

                <Pressable
                  style={styles.confirmDeleteButton}
                  onPress={handleDelete}
                >
                  <Text style={styles.confirmDeleteText}>
                    Ya, Hapus
                  </Text>
                </Pressable>
              </View>
            </View>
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
  scrollContent: {
    flexGrow: 1,
    alignItems: 'center',
    padding: 16,
  },
  content: {
    width: '100%',
    maxWidth: 850,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E1E9F0',
    padding: 14,
    marginBottom: 25,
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
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#173B57',
    marginBottom: 7,
  },
  description: {
    fontSize: 12,
    color: '#718096',
    lineHeight: 19,
  },
  totalCard: {
    backgroundColor: '#173B57',
    padding: 20,
    borderRadius: 12,
    marginBottom: 25,
  },
  totalLabel: {
    color: '#DCEAF4',
    fontSize: 12,
  },
  totalNumber: {
    color: '#FFFFFF',
    fontSize: 28,
    fontWeight: 'bold',
    marginTop: 5,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#263746',
    marginBottom: 13,
  },
  complaintCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 11,
    padding: 16,
    borderWidth: 1,
    borderColor: '#E1E9F0',
    marginBottom: 12,
  },
  complaintInfo: {
    width: '100%',
  },
  cardTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 12,
  },
  ticketCode: {
    color: '#3979A8',
    fontSize: 11,
    fontWeight: 'bold',
  },
  statusBadge: {
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 20,
  },
  statusText: {
    fontSize: 10,
    fontWeight: 'bold',
  },
  complaintTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#263746',
    marginBottom: 12,
  },
  cardBottom: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    flexWrap: 'wrap',
    gap: 6,
  },
  infoText: {
    fontSize: 10,
    color: '#718096',
  },
  typeText: {
    fontSize: 10,
    color: '#3979A8',
  },
  detailHint: {
    color: '#3979A8',
    fontSize: 11,
    fontWeight: 'bold',
    marginTop: 13,
  },
  actionContainer: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 15,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: '#EDF1F5',
  },
  editButton: {
    flex: 1,
    backgroundColor: '#EAF2F8',
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  editButtonText: {
    color: '#3979A8',
    fontSize: 12,
    fontWeight: 'bold',
  },
  deleteButton: {
    flex: 1,
    backgroundColor: '#FCEAEA',
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  deleteButtonText: {
    color: '#C0392B',
    fontSize: 12,
    fontWeight: 'bold',
  },
  buttonPressed: {
    opacity: 0.5,
  },
  confirmCard: {
    backgroundColor: '#FFFFFF',
    padding: 18,
    borderRadius: 11,
    borderWidth: 1,
    borderColor: '#E1E9F0',
    marginTop: 5,
  },
  confirmTitle: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#173B57',
    marginBottom: 8,
  },
  confirmText: {
    fontSize: 12,
    color: '#718096',
    lineHeight: 19,
  },
  confirmActions: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 16,
  },
  cancelButton: {
    flex: 1,
    padding: 12,
    borderRadius: 8,
    backgroundColor: '#EAF2F8',
    alignItems: 'center',
  },
  cancelText: {
    color: '#3979A8',
    fontWeight: 'bold',
    fontSize: 12,
  },
  confirmDeleteButton: {
    flex: 1,
    padding: 12,
    borderRadius: 8,
    backgroundColor: '#C0392B',
    alignItems: 'center',
  },
  confirmDeleteText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 12,
  },
  emptyCard: {
    backgroundColor: '#FFFFFF',
    padding: 25,
    borderRadius: 11,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E1E9F0',
  },
  emptyTitle: {
    color: '#263746',
    fontSize: 15,
    fontWeight: 'bold',
    marginBottom: 7,
  },
  emptyText: {
    color: '#718096',
    fontSize: 12,
    textAlign: 'center',
    lineHeight: 18,
  },
});
