
import React from 'react';
import {
  ActivityIndicator,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

export default function AdminScreen({
  complaints = [],
  user,
  loading = false,
  onLogout,
  onRefresh,
  onSelectComplaint,
}) {
  const total = complaints.length;

  const menunggu = complaints.filter(
    (item) => item.status === 'Dikirim'
  ).length;

  const diproses = complaints.filter(
    (item) =>
      item.status === 'Diproses' ||
      item.status === 'Diverifikasi'
  ).length;

  const selesai = complaints.filter(
    (item) => item.status === 'Selesai'
  ).length;

  const ditolak = complaints.filter(
    (item) => item.status === 'Ditolak'
  ).length;

  const getStatusColor = (status) => {
    switch (status) {
      case 'Dikirim':
        return '#D97706';
      case 'Diverifikasi':
        return '#2563EB';
      case 'Diproses':
        return '#7C3AED';
      case 'Selesai':
        return '#16A34A';
      case 'Ditolak':
        return '#DC2626';
      default:
        return '#64748B';
    }
  };

  const formatDate = (date) => {
    if (!date) return '-';

    return new Date(date).toLocaleDateString('id-ID', {
      day: '2-digit',
      month: 'long',
      year: 'numeric',
    });
  };

  const StatCard = ({ icon, label, value, color }) => (
    <View style={styles.statCard}>
      <View
        style={[
          styles.statIcon,
          { backgroundColor: color + '18' },
        ]}
      >
        <Text style={[styles.statIconText, { color }]}>
          {icon}
        </Text>
      </View>

      <Text style={styles.statValue}>{value}</Text>
      <Text style={styles.statLabel}>{label}</Text>
    </View>
  );

  return (
    <View style={styles.container}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* HEADER */}
        <View style={styles.header}>
          <View style={styles.brandContainer}>
            <View style={styles.logo}>
              <Text style={styles.logoText}>CC</Text>
            </View>

            <View>
              <Text style={styles.appName}>CampusCare</Text>
              <Text style={styles.appSubtitle}>
                Layanan Pengaduan Kampus
              </Text>
            </View>
          </View>

          <View style={styles.profileContainer}>
            <View style={styles.avatar}>
              <Text style={styles.avatarText}>
                {(user?.name || 'A').charAt(0).toUpperCase()}
              </Text>
            </View>

            <View style={styles.profileInfo}>
              <Text style={styles.profileName}>
                {user?.name || 'Administrator'}
              </Text>
              <Text style={styles.profileRole}>Admin</Text>
            </View>

            <TouchableOpacity
              style={styles.logoutButton}
              onPress={onLogout}
            >
              <Text style={styles.logoutText}>Keluar</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* WELCOME */}
        <View style={styles.welcomeCard}>
          <Text style={styles.welcomeTitle}>
            Halo, Selamat Datang!
          </Text>

          <Text style={styles.welcomeDescription}>
            Kelola dan pantau seluruh pengaduan yang masuk
            dari pengguna CampusCare.
          </Text>

          <View style={styles.adminBadge}>
            <Text style={styles.adminBadgeText}>
              PANEL ADMINISTRATOR
            </Text>
          </View>
        </View>

        {/* STATISTIK */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>
            Ringkasan Pengaduan
          </Text>

          <View style={styles.statsGrid}>
            <StatCard
              icon="▤"
              label="Total Pengaduan"
              value={total}
              color="#2563EB"
            />

            <StatCard
              icon="◷"
              label="Menunggu"
              value={menunggu}
              color="#D97706"
            />

            <StatCard
              icon="↻"
              label="Diproses"
              value={diproses}
              color="#7C3AED"
            />

            <StatCard
              icon="✓"
              label="Selesai"
              value={selesai}
              color="#16A34A"
            />
          </View>

          <View style={styles.rejectedInfo}>
            <Text style={styles.rejectedLabel}>
              Pengaduan Ditolak
            </Text>
            <Text style={styles.rejectedValue}>
              {ditolak}
            </Text>
          </View>
        </View>

        {/* DAFTAR PENGADUAN */}
        <View style={styles.section}>
          <View style={styles.listHeader}>
            <View>
              <Text style={styles.sectionTitle}>
                Semua Pengaduan
              </Text>
              <Text style={styles.sectionSubtitle}>
                Pantau dan kelola pengaduan pengguna.
              </Text>
            </View>

            <TouchableOpacity
              style={styles.refreshButton}
              onPress={onRefresh}
              disabled={loading}
            >
              <Text style={styles.refreshText}>
                ↻ Muat Ulang
              </Text>
            </TouchableOpacity>
          </View>

          {loading ? (
            <View style={styles.emptyContainer}>
              <ActivityIndicator
                size="large"
                color="#173B57"
              />
              <Text style={styles.emptyText}>
                Memuat pengaduan...
              </Text>
            </View>
          ) : complaints.length === 0 ? (
            <View style={styles.emptyContainer}>
              <Text style={styles.emptyIcon}>▤</Text>
              <Text style={styles.emptyTitle}>
                Belum Ada Pengaduan
              </Text>
              <Text style={styles.emptyText}>
                Pengaduan yang dikirim pengguna akan muncul
                di halaman ini.
              </Text>
            </View>
          ) : (
            complaints.map((item) => (
              <TouchableOpacity
                key={item.id}
                style={styles.complaintCard}
                onPress={() => onSelectComplaint(item)}
                activeOpacity={0.8}
              >
                <View style={styles.complaintTop}>
                  <Text style={styles.complaintCode}>
                    {item.complaint_code || item.code}
                  </Text>

                  <View
                    style={[
                      styles.statusBadge,
                      {
                        backgroundColor:
                          getStatusColor(item.status) + '18',
                      },
                    ]}
                  >
                    <Text
                      style={[
                        styles.statusText,
                        {
                          color: getStatusColor(item.status),
                        },
                      ]}
                    >
                      {item.status}
                    </Text>
                  </View>
                </View>

                <Text style={styles.complaintTitle}>
                  {item.title}
                </Text>

                <Text style={styles.reporter}>
                  Pelapor: {item.user_name || '-'}
                </Text>

                <View style={styles.complaintInfo}>
                  <Text style={styles.infoText}>
                    {item.type || '-'}
                  </Text>

                  <Text style={styles.infoDot}>•</Text>

                  <Text style={styles.infoText}>
                    {item.category || '-'}
                  </Text>
                </View>

                <View style={styles.complaintBottom}>
                  <Text style={styles.dateText}>
                    {formatDate(item.created_at)}
                  </Text>

                  <Text style={styles.detailLink}>
                    Lihat Detail ›
                  </Text>
                </View>
              </TouchableOpacity>
            ))
          )}
        </View>

        <Text style={styles.footer}>
          CampusCare © 2026 | Panel Administrator
        </Text>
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
    paddingBottom: 35,
    width: '100%',
    maxWidth: 1050,
    alignSelf: 'center',
    paddingHorizontal: 20,
  },

  header: {
    paddingVertical: 18,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#E1E9F0',
  },

  brandContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },

  logo: {
    width: 43,
    height: 43,
    backgroundColor: '#173B57',
    borderRadius: 11,
    alignItems: 'center',
    justifyContent: 'center',
  },

  logoText: {
    color: '#FFFFFF',
    fontSize: 17,
    fontWeight: 'bold',
  },

  appName: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#173B57',
  },

  appSubtitle: {
    fontSize: 10,
    color: '#718096',
    marginTop: 3,
  },

  profileContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 9,
  },

  avatar: {
    width: 36,
    height: 36,
    borderRadius: 20,
    backgroundColor: '#DCEAF4',
    alignItems: 'center',
    justifyContent: 'center',
  },

  avatarText: {
    color: '#173B57',
    fontWeight: 'bold',
    fontSize: 15,
  },

  profileInfo: {
    marginRight: 5,
  },

  profileName: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#263746',
  },

  profileRole: {
    fontSize: 10,
    color: '#718096',
    marginTop: 2,
  },

  logoutButton: {
    backgroundColor: '#FEE2E2',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 7,
  },

  logoutText: {
    color: '#DC2626',
    fontSize: 11,
    fontWeight: 'bold',
  },

  welcomeCard: {
    backgroundColor: '#173B57',
    padding: 24,
    borderRadius: 14,
    marginTop: 23,
  },

  welcomeTitle: {
    color: '#FFFFFF',
    fontSize: 21,
    fontWeight: 'bold',
  },

  welcomeDescription: {
    color: '#DCEAF4',
    fontSize: 12,
    lineHeight: 20,
    marginTop: 9,
    maxWidth: 550,
  },

  adminBadge: {
    alignSelf: 'flex-start',
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 11,
    paddingVertical: 7,
    borderRadius: 6,
    marginTop: 17,
  },

  adminBadgeText: {
    color: '#173B57',
    fontSize: 9,
    fontWeight: 'bold',
  },

  section: {
    marginTop: 25,
  },

  sectionTitle: {
    color: '#263746',
    fontSize: 17,
    fontWeight: 'bold',
    marginBottom: 13,
  },

  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },

  statCard: {
    flexGrow: 1,
    flexBasis: 145,
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    borderWidth: 1,
    borderColor: '#E1E9F0',
  },

  statIcon: {
    width: 35,
    height: 35,
    borderRadius: 9,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },

  statIconText: {
    fontSize: 18,
    fontWeight: 'bold',
  },

  statValue: {
    color: '#263746',
    fontSize: 23,
    fontWeight: 'bold',
  },

  statLabel: {
    color: '#718096',
    fontSize: 11,
    marginTop: 4,
  },

  rejectedInfo: {
    marginTop: 12,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E1E9F0',
    borderRadius: 10,
    padding: 14,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  rejectedLabel: {
    color: '#64748B',
    fontSize: 12,
    fontWeight: '600',
  },

  rejectedValue: {
    color: '#DC2626',
    fontSize: 17,
    fontWeight: 'bold',
  },

  listHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: 10,
    marginBottom: 13,
  },

  sectionSubtitle: {
    fontSize: 11,
    color: '#718096',
    marginTop: -7,
  },

  refreshButton: {
    backgroundColor: '#E1EAF1',
    paddingHorizontal: 12,
    paddingVertical: 9,
    borderRadius: 7,
  },

  refreshText: {
    color: '#173B57',
    fontSize: 11,
    fontWeight: 'bold',
  },

  complaintCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 17,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#E1E9F0',
  },

  complaintTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: 8,
  },

  complaintCode: {
    color: '#3979A8',
    fontSize: 11,
    fontWeight: 'bold',
  },

  statusBadge: {
    paddingHorizontal: 9,
    paddingVertical: 5,
    borderRadius: 6,
  },

  statusText: {
    fontSize: 10,
    fontWeight: 'bold',
  },

  complaintTitle: {
    color: '#263746',
    fontSize: 15,
    fontWeight: 'bold',
    marginTop: 13,
  },

  reporter: {
    color: '#64748B',
    fontSize: 11,
    marginTop: 7,
  },

  complaintInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
    marginTop: 10,
  },

  infoText: {
    color: '#64748B',
    fontSize: 10,
  },

  infoDot: {
    color: '#9AA8B5',
    fontSize: 10,
  },

  complaintBottom: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderTopWidth: 1,
    borderTopColor: '#EDF1F5',
    marginTop: 13,
    paddingTop: 12,
  },

  dateText: {
    color: '#9AA8B5',
    fontSize: 10,
  },

  detailLink: {
    color: '#3979A8',
    fontSize: 11,
    fontWeight: 'bold',
  },

  emptyContainer: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 35,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E1E9F0',
  },

  emptyIcon: {
    fontSize: 35,
    color: '#9AA8B5',
    marginBottom: 12,
  },

  emptyTitle: {
    color: '#263746',
    fontSize: 15,
    fontWeight: 'bold',
  },

  emptyText: {
    color: '#718096',
    fontSize: 11,
    textAlign: 'center',
    lineHeight: 18,
    marginTop: 7,
  },

  footer: {
    textAlign: 'center',
    color: '#9AA8B5',
    fontSize: 10,
    marginTop: 30,
  },
});
