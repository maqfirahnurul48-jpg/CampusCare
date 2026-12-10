
import React from 'react';
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  useWindowDimensions,
} from 'react-native';

export default function HomeScreen({
  onLogout,
  onCreateComplaint,
  onHistory,
  complaints = [],
  user = null,
}) {
  const { width } = useWindowDimensions();
  const isDesktop = width >= 768;

  const totalComplaints = complaints.length;

  // Hanya status Diproses yang dihitung sebagai Diproses.
  const processingComplaints = complaints.filter(
    (item) => item.status === 'Diproses'
  ).length;

  const completedComplaints = complaints.filter(
    (item) => item.status === 'Selesai'
  ).length;

  const displayName = user?.name || 'Pengguna';
  const displayRole = {
    mahasiswa: 'Mahasiswa',
    dosen: 'Dosen',
    tendik: 'Tenaga Kependidikan',
    admin: 'Admin',
  }[user?.role] || 'Pengguna';

  const initials = displayName
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0])
    .join('')
    .toUpperCase();

  const summary = [
    {
      label: 'Total',
      number: totalComplaints,
      icon: '▤',
      color: '#EAF2F8',
    },
    {
      label: 'Diproses',
      number: processingComplaints,
      icon: '◷',
      color: '#FFF3D6',
    },
    {
      label: 'Selesai',
      number: completedComplaints,
      icon: '✓',
      color: '#DDF6E8',
    },
  ];

  const getStatusStyle = (status) => {
    switch (status) {
      case 'Selesai':
        return {
          color: '#DDF6E8',
          textColor: '#21834D',
        };
      case 'Diproses':
        return {
          color: '#FFF1C7',
          textColor: '#A66B00',
        };
      case 'Diverifikasi':
        return {
          color: '#E5F0FA',
          textColor: '#3979A8',
        };
      case 'Ditolak':
        return {
          color: '#FCE4E4',
          textColor: '#C0392B',
        };
      default:
        return {
          color: '#F0EAFE',
          textColor: '#7952A3',
        };
    }
  };

  const latestComplaints = complaints.slice(0, 3);

  return (
    <View style={styles.container}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.content}>
          <View style={styles.header}>
            <View style={styles.brand}>
              <View style={styles.logo}>
                <Text style={styles.logoText}>CC</Text>
              </View>

              <View>
                <Text style={styles.brandName}>CampusCare</Text>
                <Text style={styles.brandSubtitle}>
                  Layanan Pengaduan Kampus
                </Text>
              </View>
            </View>

            <View style={styles.profile}>
              <View style={styles.avatar}>
                <Text style={styles.avatarText}>
                  {initials || 'CC'}
                </Text>
              </View>

              <View>
                <Text style={styles.profileName}>
                  Halo, {displayName}
                </Text>
                <Text style={styles.profileRole}>
                  {displayRole}
                </Text>
              </View>
            </View>
          </View>

          <View
            style={[
              styles.welcomeCard,
              isDesktop && styles.welcomeDesktop,
            ]}
          >
            <View style={styles.welcomeText}>
              <Text style={styles.welcomeTitle}>
                Halo, Selamat Datang!
              </Text>

              <Text style={styles.welcomeDescription}>
                Ada masalah fasilitas atau layanan kampus?
                Laporkan dengan mudah di sini.
              </Text>
            </View>

            <TouchableOpacity
              style={styles.createButton}
              onPress={onCreateComplaint}
            >
              <Text style={styles.createButtonText}>
                ＋ Buat Pengaduan
              </Text>
            </TouchableOpacity>
          </View>

          <Text style={styles.sectionTitle}>
            Ringkasan Pengaduan
          </Text>

          <View style={styles.summaryContainer}>
            {summary.map((item) => (
              <View key={item.label} style={styles.summaryCard}>
                <View
                  style={[
                    styles.summaryIcon,
                    { backgroundColor: item.color },
                  ]}
                >
                  <Text style={styles.summaryIconText}>
                    {item.icon}
                  </Text>
                </View>

                <View>
                  <Text style={styles.summaryLabel}>
                    {item.label}
                  </Text>

                  <Text style={styles.summaryNumber}>
                    {item.number}
                  </Text>
                </View>
              </View>
            ))}
          </View>

          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>
              Pengaduan Terbaru
            </Text>

            <TouchableOpacity onPress={onHistory}>
              <Text style={styles.seeAll}>Lihat Semua ›</Text>
            </TouchableOpacity>
          </View>

          {latestComplaints.length > 0 ? (
            latestComplaints.map((item) => {
              const statusStyle = getStatusStyle(item.status);

              return (
                <View
                  key={item.code || item.id}
                  style={styles.complaintCard}
                >
                  <View style={styles.complaintTop}>
                    <Text style={styles.ticketCode}>
                      {item.code}
                    </Text>

                    <View
                      style={[
                        styles.statusBadge,
                        { backgroundColor: statusStyle.color },
                      ]}
                    >
                      <Text
                        style={[
                          styles.statusText,
                          { color: statusStyle.textColor },
                        ]}
                      >
                        {item.status}
                      </Text>
                    </View>
                  </View>

                  <Text style={styles.complaintTitle}>
                    {item.title}
                  </Text>

                  <View style={styles.complaintBottom}>
                    <Text style={styles.complaintInfo}>
                      {item.date}
                    </Text>

                    <Text style={styles.complaintInfo}>
                      Pengaduan {item.type}
                    </Text>
                  </View>
                </View>
              );
            })
          ) : (
            <View style={styles.emptyCard}>
              <Text style={styles.emptyTitle}>
                Belum Ada Pengaduan
              </Text>

              <Text style={styles.emptyDescription}>
                Pengaduan yang kamu buat akan muncul di sini.
              </Text>
            </View>
          )}

          <View style={styles.navigation}>
            <TouchableOpacity style={styles.navItem}>
              <Text style={styles.navIcon}>⌂</Text>
              <Text style={styles.navActive}>Beranda</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.navItem}
              onPress={onCreateComplaint}
            >
              <Text style={styles.navIcon}>＋</Text>
              <Text style={styles.navText}>Buat</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.navItem}
              onPress={onHistory}
            >
              <Text style={styles.navIcon}>◷</Text>
              <Text style={styles.navText}>Riwayat</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.navItem}
              onPress={onLogout}
            >
              <Text style={styles.navIcon}>⇥</Text>
              <Text style={styles.navText}>Keluar</Text>
            </TouchableOpacity>
          </View>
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
    padding: 16,
    alignItems: 'center',
  },
  content: {
    width: '100%',
    maxWidth: 1050,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    padding: 16,
    borderRadius: 12,
    marginBottom: 22,
    borderWidth: 1,
    borderColor: '#E1E9F0',
    flexWrap: 'wrap',
    gap: 12,
  },
  brand: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  logo: {
    width: 42,
    height: 42,
    borderRadius: 12,
    backgroundColor: '#173B57',
    justifyContent: 'center',
    alignItems: 'center',
  },
  logoText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 15,
  },
  brandName: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#173B57',
  },
  brandSubtitle: {
    fontSize: 10,
    color: '#718096',
    marginTop: 3,
  },
  profile: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 9,
  },
  avatar: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#173B57',
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 11,
  },
  profileName: {
    color: '#263746',
    fontSize: 12,
    fontWeight: 'bold',
  },
  profileRole: {
    color: '#718096',
    fontSize: 10,
    marginTop: 2,
  },
  welcomeCard: {
    backgroundColor: '#173B57',
    padding: 22,
    borderRadius: 14,
    marginBottom: 24,
    gap: 18,
  },
  welcomeDesktop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  welcomeText: {
    flex: 1,
  },
  welcomeTitle: {
    color: '#FFFFFF',
    fontSize: 21,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  welcomeDescription: {
    color: '#DCEAF4',
    fontSize: 12,
    lineHeight: 19,
  },
  createButton: {
    backgroundColor: '#FFFFFF',
    paddingVertical: 13,
    paddingHorizontal: 18,
    borderRadius: 9,
    alignItems: 'center',
  },
  createButtonText: {
    color: '#173B57',
    fontWeight: 'bold',
    fontSize: 12,
  },
  sectionTitle: {
    fontSize: 17,
    color: '#263746',
    fontWeight: 'bold',
    marginBottom: 14,
  },
  summaryContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
    marginBottom: 26,
  },
  summaryCard: {
    flex: 1,
    minWidth: 100,
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E1E9F0',
    padding: 13,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  summaryIcon: {
    width: 36,
    height: 36,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  summaryIconText: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#173B57',
  },
  summaryLabel: {
    fontSize: 11,
    color: '#718096',
  },
  summaryNumber: {
    fontSize: 21,
    color: '#173B57',
    fontWeight: 'bold',
    marginTop: 3,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  seeAll: {
    color: '#3979A8',
    fontSize: 12,
    fontWeight: 'bold',
    marginBottom: 14,
  },
  complaintCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 11,
    padding: 15,
    borderWidth: 1,
    borderColor: '#E1E9F0',
    marginBottom: 10,
  },
  complaintTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 9,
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
    color: '#263746',
    fontWeight: 'bold',
    fontSize: 13,
    marginBottom: 10,
  },
  complaintBottom: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    flexWrap: 'wrap',
    gap: 5,
  },
  complaintInfo: {
    fontSize: 10,
    color: '#718096',
  },
  emptyCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 11,
    padding: 25,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E1E9F0',
    marginBottom: 10,
  },
  emptyTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#263746',
    marginBottom: 6,
  },
  emptyDescription: {
    fontSize: 12,
    color: '#718096',
    textAlign: 'center',
  },
  navigation: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E1E9F0',
    paddingVertical: 12,
    marginTop: 18,
    marginBottom: 12,
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  navItem: {
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 8,
  },
  navIcon: {
    color: '#3979A8',
    fontSize: 20,
  },
  navActive: {
    color: '#173B57',
    fontSize: 11,
    fontWeight: 'bold',
  },
  navText: {
    color: '#718096',
    fontSize: 11,
  },
});
