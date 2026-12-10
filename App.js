
import React, { useState } from 'react';
import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
  ActivityIndicator,
} from 'react-native';
import { StatusBar } from 'expo-status-bar';

import HistoryScreen from './HistoryScreen';
import ComplaintFormScreen from './ComplaintFormScreen';
import HomeScreen from './HomeScreen';
import SelectComplaintScreen from './SelectComplaintScreen';
import ComplaintDetailScreen from './ComplaintDetailScreen';
import EditComplaintScreen from './EditComplaintScreen';
import AdminScreen from './AdminScreen';

const API_URL = Platform.OS === 'web'
  ? 'http://localhost:5000/api'
  : 'http://192.168.18.19:5000/api';

export default function App() {
  const [currentScreen, setCurrentScreen] = useState('login');
  const [selectedComplaintType, setSelectedComplaintType] = useState('');
  const [selectedComplaint, setSelectedComplaint] = useState(null);
  const [complaints, setComplaints] = useState([]);

  const [identity, setIdentity] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [showLoginPassword, setShowLoginPassword] = useState(false);

  const [fullName, setFullName] = useState('');
  const [registerIdentity, setRegisterIdentity] = useState('');
  const [email, setEmail] = useState('');
  const [registerPassword, setRegisterPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showRegisterPassword, setShowRegisterPassword] = useState(false);

  const [token, setToken] = useState('');
  const [currentUser, setCurrentUser] = useState(null);
  const [loading, setLoading] = useState(false);

  const showMessage = (title, message) => {
    if (Platform.OS === 'web') {
      window.alert(`${title}\n\n${message}`);
    } else {
      Alert.alert(title, message);
    }
  };

  // AMBIL PENGADUAN
  const loadComplaints = async (authToken = token, user = currentUser) => {
    const isAdmin = user?.role === 'admin';

    const endpoint = isAdmin
      ? `${API_URL}/complaints/admin/all`
      : `${API_URL}/complaints`;

    const response = await fetch(endpoint, {
      method: 'GET',
      headers: {
        Authorization: `Bearer ${authToken}`,
      },
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || 'Gagal mengambil pengaduan.');
    }

    const formattedComplaints = (data.complaints || []).map((item) => ({
      ...item,
      code: item.complaint_code,
      date: new Date(item.created_at).toLocaleDateString('id-ID', {
        day: '2-digit',
        month: 'long',
        year: 'numeric',
      }),
    }));

    setComplaints(formattedComplaints);
  };

  // LOGIN
  const handleLogin = async () => {
    if (!identity.trim() || !loginPassword) {
      showMessage('Perhatian', 'Silakan isi identitas dan password.');
      return;
    }

    try {
      setLoading(true);

      const response = await fetch(`${API_URL}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          identity_number: identity.trim(),
          password: loginPassword,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Login gagal.');
      }

      setToken(data.token);
      setCurrentUser(data.user);

      await loadComplaints(data.token, data.user);

      setCurrentScreen('home');
      setLoginPassword('');
    } catch (error) {
      showMessage('Login Gagal', error.message);
    } finally {
      setLoading(false);
    }
  };

  // REGISTER
  const handleRegister = async () => {
    if (
      !fullName.trim() ||
      !registerIdentity.trim() ||
      !email.trim() ||
      !registerPassword ||
      !confirmPassword
    ) {
      showMessage('Perhatian', 'Semua kolom wajib diisi.');
      return;
    }

    if (!email.includes('@')) {
      showMessage('Perhatian', 'Masukkan email yang valid.');
      return;
    }

    if (registerPassword.length < 8) {
      showMessage('Perhatian', 'Password minimal 8 karakter.');
      return;
    }

    if (registerPassword !== confirmPassword) {
      showMessage('Perhatian', 'Konfirmasi password tidak cocok.');
      return;
    }

    try {
      setLoading(true);

      const response = await fetch(`${API_URL}/auth/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          identity_number: registerIdentity.trim(),
          name: fullName.trim(),
          email: email.trim(),
          password: registerPassword,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Registrasi gagal.');
      }

      showMessage(
        'Pendaftaran Berhasil',
        'Akun berhasil dibuat. Silakan login menggunakan akun kamu.'
      );

      setFullName('');
      setRegisterIdentity('');
      setEmail('');
      setRegisterPassword('');
      setConfirmPassword('');
      setCurrentScreen('login');
    } catch (error) {
      showMessage('Registrasi Gagal', error.message);
    } finally {
      setLoading(false);
    }
  };

  // TAMBAH PENGADUAN
  const handleCreateComplaint = async (complaintData) => {
    try {
      setLoading(true);

      const response = await fetch(`${API_URL}/complaints`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          ...complaintData,
          type: selectedComplaintType,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Gagal mengirim pengaduan.');
      }

      await loadComplaints();

      setCurrentScreen('history');
      showMessage('Berhasil', 'Pengaduan berhasil dikirim.');
    } catch (error) {
      showMessage('Gagal', error.message);
    } finally {
      setLoading(false);
    }
  };

  // DETAIL PENGADUAN
  const handleSelectComplaint = async (complaint) => {
    try {
      const endpoint = currentUser?.role === 'admin'
        ? `${API_URL}/complaints/admin/${complaint.id}`
        : `${API_URL}/complaints/${complaint.id}`;

      const response = await fetch(endpoint, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Gagal mengambil detail.');
      }

      setSelectedComplaint({
        ...data.complaint,
        code: data.complaint.complaint_code,
        history: data.history || [],
      });

      setCurrentScreen(
        currentUser?.role === 'admin'
          ? 'adminDetail'
          : 'complaintDetail'
      );
    } catch (error) {
      showMessage('Gagal', error.message);
    }
  };

  // ADMIN: UBAH STATUS
  const handleUpdateStatus = async (status, note) => {
    if (!selectedComplaint) return;

    try {
      setLoading(true);

      const response = await fetch(
        `${API_URL}/complaints/admin/${selectedComplaint.id}/status`,
        {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({ status, note }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Gagal memperbarui status.');
      }

      // Ambil data terbaru dari server
      await loadComplaints();

      const detailResponse = await fetch(
        `${API_URL}/complaints/admin/${selectedComplaint.id}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const detailData = await detailResponse.json();

      if (!detailResponse.ok) {
        throw new Error(
          detailData.message || 'Gagal memuat detail terbaru.'
        );
      }

      setSelectedComplaint({
        ...detailData.complaint,
        code: detailData.complaint.complaint_code,
        history: detailData.history || [],
      });

      // BEDAKAN STATUS BERUBAH DAN TIDAK BERUBAH
      if (data.changed === false) {
        showMessage(
          'Informasi',
          data.message || `Status pengaduan sudah ${status}. Tidak ada perubahan.`
        );
      } else {
        showMessage(
          'Berhasil',
          data.message || 'Status pengaduan berhasil diperbarui.'
        );
      }
    } catch (error) {
      showMessage('Gagal', error.message);
    } finally {
      setLoading(false);
    }
  };

  // EDIT PENGADUAN
  const handleEditComplaint = (complaint) => {
    setSelectedComplaint(complaint);
    setCurrentScreen('editComplaint');
  };

  const handleSaveComplaint = async (updatedComplaint) => {
    try {
      setLoading(true);

      const response = await fetch(
        `${API_URL}/complaints/${updatedComplaint.id}`,
        {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            type: updatedComplaint.type,
            category: updatedComplaint.category,
            title: updatedComplaint.title,
            description: updatedComplaint.description,
            location: updatedComplaint.location,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Gagal memperbarui pengaduan.');
      }

      await loadComplaints();

      setSelectedComplaint(null);
      setCurrentScreen('history');

      showMessage('Berhasil', 'Pengaduan berhasil diperbarui.');
    } catch (error) {
      showMessage('Gagal', error.message);
    } finally {
      setLoading(false);
    }
  };

  // HAPUS PENGADUAN
  const handleDeleteComplaint = async (complaint) => {
    const confirmDelete = Platform.OS === 'web'
      ? window.confirm('Yakin ingin menghapus pengaduan ini?')
      : await new Promise((resolve) => {
          Alert.alert(
            'Hapus Pengaduan',
            'Yakin ingin menghapus pengaduan ini?',
            [
              { text: 'Batal', onPress: () => resolve(false) },
              { text: 'Hapus', onPress: () => resolve(true) },
            ]
          );
        });

    if (!confirmDelete) return;

    try {
      setLoading(true);

      const response = await fetch(
        `${API_URL}/complaints/${complaint.id}`,
        {
          method: 'DELETE',
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Gagal menghapus pengaduan.');
      }

      await loadComplaints();

      setSelectedComplaint(null);
      setCurrentScreen('history');

      showMessage('Berhasil', 'Pengaduan berhasil dihapus.');
    } catch (error) {
      showMessage('Gagal', error.message);
    } finally {
      setLoading(false);
    }
  };

  // LOGOUT
  const handleLogout = () => {
    setToken('');
    setCurrentUser(null);
    setComplaints([]);
    setIdentity('');
    setLoginPassword('');
    setSelectedComplaint(null);
    setCurrentScreen('login');
  };

  // DASHBOARD ADMIN
  if (currentScreen === 'home' && currentUser?.role === 'admin') {
    return (
      <>
        <StatusBar style="dark" />
        <AdminScreen
          complaints={complaints}
          user={currentUser}
          loading={loading}
          onLogout={handleLogout}
          onRefresh={() => loadComplaints()}
          onSelectComplaint={handleSelectComplaint}
        />
      </>
    );
  }

  // DETAIL ADMIN
  if (currentScreen === 'adminDetail') {
    return (
      <AdminDetailScreen
        complaint={selectedComplaint}
        loading={loading}
        onBack={() => setCurrentScreen('home')}
        onUpdateStatus={handleUpdateStatus}
      />
    );
  }

  // PILIH JENIS PENGADUAN
  if (currentScreen === 'selectComplaint') {
    return (
      <SelectComplaintScreen
        onBack={() => setCurrentScreen('home')}
        onSelect={(type) => {
          setSelectedComplaintType(type);
          setCurrentScreen('complaintForm');
        }}
      />
    );
  }

  // FORM PENGADUAN
  if (currentScreen === 'complaintForm') {
    return (
      <ComplaintFormScreen
        complaintType={selectedComplaintType}
        onBack={() => setCurrentScreen('selectComplaint')}
        onSubmit={handleCreateComplaint}
      />
    );
  }

  // RIWAYAT MAHASISWA
  if (currentScreen === 'history') {
    return (
      <HistoryScreen
        complaints={complaints}
        onBack={() => setCurrentScreen('home')}
        onSelectComplaint={handleSelectComplaint}
        onEditComplaint={handleEditComplaint}
        onDeleteComplaint={handleDeleteComplaint}
      />
    );
  }

  // DETAIL MAHASISWA
  if (currentScreen === 'complaintDetail') {
    return (
      <ComplaintDetailScreen
        complaint={selectedComplaint}
        onBack={() => setCurrentScreen('history')}
      />
    );
  }

  // EDIT MAHASISWA
  if (currentScreen === 'editComplaint') {
    return (
      <EditComplaintScreen
        complaint={selectedComplaint}
        onBack={() => setCurrentScreen('history')}
        onSave={handleSaveComplaint}
      />
    );
  }

  // DASHBOARD MAHASISWA
  if (currentScreen === 'home') {
    return (
      <HomeScreen
        complaints={complaints}
        user={currentUser}
        onLogout={handleLogout}
        onCreateComplaint={() => setCurrentScreen('selectComplaint')}
        onHistory={() => setCurrentScreen('history')}
      />
    );
  }

  // LOGIN DAN REGISTER
  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <StatusBar style="dark" />

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.card}>
          <View style={styles.header}>
            <View style={styles.logo}>
              <Text style={styles.logoText}>CC</Text>
            </View>

            <Text style={styles.appName}>CampusCare</Text>

            <Text style={styles.description}>
              Layanan pengaduan masalah kampus untuk mahasiswa,
              dosen, dan tenaga kependidikan.
            </Text>
          </View>

          {currentScreen === 'login' ? (
            <>
              <Text style={styles.title}>Masuk ke Akun</Text>

              <Text style={styles.label}>NIM / NIP / ID Pegawai</Text>

              <TextInput
                style={styles.input}
                placeholder="Masukkan nomor identitas"
                placeholderTextColor="#9AA8B5"
                value={identity}
                onChangeText={setIdentity}
                autoCapitalize="none"
                autoCorrect={false}
              />

              <Text style={styles.label}>Password</Text>

              <View style={styles.passwordContainer}>
                <TextInput
                  style={styles.passwordInput}
                  placeholder="Masukkan password Anda"
                  placeholderTextColor="#9AA8B5"
                  value={loginPassword}
                  onChangeText={setLoginPassword}
                  secureTextEntry={!showLoginPassword}
                />

                <TouchableOpacity
                  onPress={() => setShowLoginPassword(!showLoginPassword)}
                >
                  <Text style={styles.showPassword}>
                    {showLoginPassword ? 'Sembunyikan' : 'Lihat'}
                  </Text>
                </TouchableOpacity>
              </View>

              <TouchableOpacity
                style={styles.primaryButton}
                onPress={handleLogin}
                disabled={loading}
              >
                {loading ? (
                  <ActivityIndicator color="#FFFFFF" />
                ) : (
                  <Text style={styles.buttonText}>Masuk</Text>
                )}
              </TouchableOpacity>

              <View style={styles.switchContainer}>
                <Text style={styles.switchText}>
                  Belum memiliki akun?
                </Text>

                <TouchableOpacity
                  onPress={() => setCurrentScreen('register')}
                >
                  <Text style={styles.link}>Daftar</Text>
                </TouchableOpacity>
              </View>
            </>
          ) : (
            <>
              <Text style={styles.title}>Daftar Akun</Text>

              <Text style={styles.subtitle}>
                Buat akun CampusCare untuk mulai melapor.
              </Text>

              <Text style={styles.label}>Nama Lengkap</Text>

              <TextInput
                style={styles.input}
                placeholder="Contoh: Ahmad Rizki"
                placeholderTextColor="#9AA8B5"
                value={fullName}
                onChangeText={setFullName}
              />

              <Text style={styles.label}>NIM / NIP / ID Pegawai</Text>

              <TextInput
                style={styles.input}
                placeholder="Masukkan nomor identitas"
                placeholderTextColor="#9AA8B5"
                value={registerIdentity}
                onChangeText={setRegisterIdentity}
                autoCapitalize="none"
              />

              <Text style={styles.label}>Email Kampus</Text>

              <TextInput
                style={styles.input}
                placeholder="nama@kampus.ac.id"
                placeholderTextColor="#9AA8B5"
                value={email}
                onChangeText={setEmail}
                keyboardType="email-address"
                autoCapitalize="none"
                autoCorrect={false}
              />

              <Text style={styles.label}>Password</Text>

              <View style={styles.passwordContainer}>
                <TextInput
                  style={styles.passwordInput}
                  placeholder="Minimal 8 karakter"
                  placeholderTextColor="#9AA8B5"
                  value={registerPassword}
                  onChangeText={setRegisterPassword}
                  secureTextEntry={!showRegisterPassword}
                />

                <TouchableOpacity
                  onPress={() =>
                    setShowRegisterPassword(!showRegisterPassword)
                  }
                >
                  <Text style={styles.showPassword}>
                    {showRegisterPassword ? 'Sembunyikan' : 'Lihat'}
                  </Text>
                </TouchableOpacity>
              </View>

              <Text style={styles.label}>Konfirmasi Password</Text>

              <TextInput
                style={styles.input}
                placeholder="Ulangi password"
                placeholderTextColor="#9AA8B5"
                value={confirmPassword}
                onChangeText={setConfirmPassword}
                secureTextEntry={!showRegisterPassword}
              />

              <TouchableOpacity
                style={styles.primaryButton}
                onPress={handleRegister}
                disabled={loading}
              >
                {loading ? (
                  <ActivityIndicator color="#FFFFFF" />
                ) : (
                  <Text style={styles.buttonText}>Daftar Akun</Text>
                )}
              </TouchableOpacity>

              <View style={styles.switchContainer}>
                <Text style={styles.switchText}>
                  Sudah punya akun?
                </Text>

                <TouchableOpacity
                  onPress={() => setCurrentScreen('login')}
                >
                  <Text style={styles.link}>Masuk</Text>
                </TouchableOpacity>
              </View>
            </>
          )}

          <Text style={styles.footer}>
            Portal Pengaduan Resmi Lingkungan Kampus
          </Text>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

// DETAIL DAN PENGELOLAAN ADMIN
function AdminDetailScreen({
  complaint,
  loading,
  onBack,
  onUpdateStatus,
}) {
  const [status, setStatus] = useState(
    complaint?.status || 'Dikirim'
  );
  const [note, setNote] = useState('');

  const statuses = [
    'Diverifikasi',
    'Diproses',
    'Selesai',
    'Ditolak',
  ];

  if (!complaint) return null;

  const submitStatus = () => {
    if (status === 'Ditolak' && !note.trim()) {
      if (Platform.OS === 'web') {
        window.alert('Alasan penolakan wajib diisi.');
      } else {
        Alert.alert('Perhatian', 'Alasan penolakan wajib diisi.');
      }
      return;
    }

    onUpdateStatus(status, note);
  };

  return (
    <View style={styles.detailContainer}>
      <ScrollView contentContainerStyle={styles.detailContent}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={onBack}
        >
          <Text style={styles.backText}>‹ Kembali ke Dashboard</Text>
        </TouchableOpacity>

        <Text style={styles.detailHeading}>Detail Pengaduan</Text>

        <View style={styles.detailCard}>
          <Text style={styles.detailCode}>
            {complaint.complaint_code || complaint.code}
          </Text>

          <Text style={styles.detailTitle}>{complaint.title}</Text>

          <Text style={styles.detailLabel}>Informasi Pelapor</Text>
          <Text style={styles.detailValue}>
            {complaint.user_name || '-'}
          </Text>
          <Text style={styles.detailValue}>
            Identitas: {complaint.identity_number || '-'}
          </Text>
          <Text style={styles.detailValue}>
            Email: {complaint.user_email || '-'}
          </Text>

          <View style={styles.detailDivider} />

          <Text style={styles.detailLabel}>Jenis Pengaduan</Text>
          <Text style={styles.detailValue}>
            {complaint.type} • {complaint.category}
          </Text>

          <Text style={styles.detailLabel}>Lokasi</Text>
          <Text style={styles.detailValue}>
            {complaint.location || 'Tidak dicantumkan'}
          </Text>

          <Text style={styles.detailLabel}>Deskripsi</Text>
          <Text style={styles.descriptionText}>
            {complaint.description}
          </Text>

          <View style={styles.detailDivider} />

          <Text style={styles.detailLabel}>Status Saat Ini</Text>
          <Text style={styles.currentStatus}>{complaint.status}</Text>

          <Text style={styles.detailLabel}>Riwayat Status</Text>

          {complaint.history?.length ? (
            complaint.history.map((item, index) => (
              <View key={index} style={styles.historyItem}>
                <Text style={styles.historyStatus}>{item.status}</Text>
                <Text style={styles.historyNote}>
                  {item.note || '-'}
                </Text>
                <Text style={styles.historyDate}>
                  {new Date(item.created_at).toLocaleString('id-ID')}
                </Text>
              </View>
            ))
          ) : (
            <Text style={styles.detailValue}>
              Belum ada riwayat status.
            </Text>
          )}
        </View>

        <View style={styles.detailCard}>
          <Text style={styles.detailHeading}>Kelola Status</Text>

          <Text style={styles.detailLabel}>Pilih Status Baru</Text>

          <View style={styles.statusOptions}>
            {statuses.map((item) => (
              <TouchableOpacity
                key={item}
                style={[
                  styles.statusOption,
                  status === item && styles.statusOptionActive,
                ]}
                onPress={() => setStatus(item)}
              >
                <Text
                  style={[
                    styles.statusOptionText,
                    status === item && styles.statusOptionTextActive,
                  ]}
                >
                  {item}
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          <Text style={styles.detailLabel}>
            Catatan Admin {status === 'Ditolak' ? '(Wajib)' : '(Opsional)'}
          </Text>

          <TextInput
            style={styles.noteInput}
            placeholder={
              status === 'Ditolak'
                ? 'Tuliskan alasan penolakan...'
                : 'Tuliskan catatan perkembangan pengaduan...'
            }
            value={note}
            onChangeText={setNote}
            multiline
            textAlignVertical="top"
          />

          <TouchableOpacity
            style={styles.saveStatusButton}
            onPress={submitStatus}
            disabled={loading}
          >
            {loading ? (
              <ActivityIndicator color="#FFFFFF" />
            ) : (
              <Text style={styles.saveStatusText}>
                Simpan Perubahan Status
              </Text>
            )}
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
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  card: {
    width: '100%',
    maxWidth: 430,
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 24,
    borderWidth: 1,
    borderColor: '#E1E9F0',
    elevation: 3,
    shadowColor: '#173B57',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
  },
  header: {
    alignItems: 'center',
    marginBottom: 28,
  },
  logo: {
    width: 58,
    height: 58,
    backgroundColor: '#173B57',
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  logoText: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: 'bold',
  },
  appName: {
    fontSize: 23,
    fontWeight: 'bold',
    color: '#173B57',
    marginBottom: 8,
  },
  description: {
    fontSize: 12,
    color: '#718096',
    textAlign: 'center',
    lineHeight: 19,
    maxWidth: 280,
  },
  title: {
    fontSize: 19,
    fontWeight: 'bold',
    color: '#263746',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 12,
    color: '#718096',
    marginBottom: 18,
  },
  label: {
    fontSize: 13,
    fontWeight: '600',
    color: '#34495E',
    marginBottom: 8,
  },
  input: {
    height: 46,
    borderWidth: 1,
    borderColor: '#DCE5ED',
    borderRadius: 9,
    paddingHorizontal: 13,
    fontSize: 13,
    color: '#263746',
    marginBottom: 16,
    backgroundColor: '#FFFFFF',
  },
  passwordContainer: {
    height: 46,
    borderWidth: 1,
    borderColor: '#DCE5ED',
    borderRadius: 9,
    paddingHorizontal: 13,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 18,
  },
  passwordInput: {
    flex: 1,
    fontSize: 13,
    color: '#263746',
  },
  showPassword: {
    color: '#3979A8',
    fontSize: 11,
    fontWeight: '600',
  },
  primaryButton: {
    height: 46,
    backgroundColor: '#173B57',
    borderRadius: 9,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 4,
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: 'bold',
  },
  switchContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 20,
    gap: 5,
  },
  switchText: {
    color: '#718096',
    fontSize: 12,
  },
  link: {
    color: '#3979A8',
    fontWeight: 'bold',
    fontSize: 12,
  },
  footer: {
    textAlign: 'center',
    color: '#9AA8B5',
    fontSize: 10,
    marginTop: 28,
  },
  detailContainer: {
    flex: 1,
    backgroundColor: '#F2F7FB',
  },
  detailContent: {
    width: '100%',
    maxWidth: 750,
    alignSelf: 'center',
    padding: 20,
    paddingBottom: 40,
  },
  backButton: {
    marginBottom: 18,
    alignSelf: 'flex-start',
  },
  backText: {
    color: '#3979A8',
    fontSize: 13,
    fontWeight: 'bold',
  },
  detailHeading: {
    color: '#173B57',
    fontSize: 21,
    fontWeight: 'bold',
    marginBottom: 16,
  },
  detailCard: {
    backgroundColor: '#FFFFFF',
    padding: 20,
    borderRadius: 13,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: '#E1E9F0',
  },
  detailCode: {
    color: '#3979A8',
    fontWeight: 'bold',
    fontSize: 12,
    marginBottom: 10,
  },
  detailTitle: {
    color: '#263746',
    fontSize: 19,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  detailLabel: {
    color: '#718096',
    fontSize: 12,
    fontWeight: 'bold',
    marginTop: 14,
    marginBottom: 6,
  },
  detailValue: {
    color: '#263746',
    fontSize: 13,
    lineHeight: 20,
  },
  detailDivider: {
    height: 1,
    backgroundColor: '#E1E9F0',
    marginVertical: 16,
  },
  descriptionText: {
    color: '#263746',
    fontSize: 13,
    lineHeight: 21,
  },
  currentStatus: {
    color: '#3979A8',
    fontSize: 14,
    fontWeight: 'bold',
  },
  historyItem: {
    borderLeftWidth: 3,
    borderLeftColor: '#3979A8',
    paddingLeft: 12,
    paddingVertical: 7,
    marginTop: 8,
  },
  historyStatus: {
    color: '#263746',
    fontSize: 13,
    fontWeight: 'bold',
  },
  historyNote: {
    color: '#718096',
    fontSize: 12,
    marginTop: 4,
  },
  historyDate: {
    color: '#9AA8B5',
    fontSize: 10,
    marginTop: 4,
  },
  statusOptions: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 10,
  },
  statusOption: {
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderWidth: 1,
    borderColor: '#DCE5ED',
    borderRadius: 8,
    backgroundColor: '#FFFFFF',
  },
  statusOptionActive: {
    backgroundColor: '#173B57',
    borderColor: '#173B57',
  },
  statusOptionText: {
    color: '#34495E',
    fontSize: 11,
    fontWeight: '600',
  },
  statusOptionTextActive: {
    color: '#FFFFFF',
  },
  noteInput: {
    minHeight: 95,
    borderWidth: 1,
    borderColor: '#DCE5ED',
    borderRadius: 9,
    padding: 12,
    color: '#263746',
    fontSize: 13,
    marginTop: 4,
  },
  saveStatusButton: {
    minHeight: 46,
    backgroundColor: '#173B57',
    borderRadius: 9,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 18,
    paddingHorizontal: 12,
  },
  saveStatusText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 13,
  },
});
