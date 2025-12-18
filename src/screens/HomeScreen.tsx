import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  TextInput,
  TouchableOpacity,
  ScrollView,
  Platform,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { useAuth } from '../context/AuthContext';

const HomeScreen = () => {
  const [tripType, setTripType] = useState<'Single Trip' | 'Round Trip'>(
    'Single Trip',
  );
  const [pickup, setPickup] = useState('123 Main Street, Anytown');
  const [dropoff, setDropoff] = useState('456 Oak Avenue, Sometown');
  const [date, setDate] = useState('Today, 24 July');
  const [time, setTime] = useState('10:30 AM');
  const [duration, setDuration] = useState('4 hours');

  // Auth context for potential logout if needed, though Profile handles that
  const {} = useAuth();

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Book Driver</Text>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* Banner */}
        <Image
          source={{
            uri: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBasbVNz6VH9zjbIEvkdQ7gRAEdElCCU4blkx1hhPZSfAi-zwcOZ19gm7Z8fwEMdCs5go-CX8dE0FTKDUCDCBnyx_cffhKlaIoFzJ5kYb8dO7BmsQk-hv5QCnvx1qcJel3xV0wdgwrr5Sav8hGyT2kD0ByHhugfA5yy4F2mtaJw4VIXqGUNwqPhqYtevVhAVUvSWQe82BW7BqTRaD-fUYn4khfF1IpITQjfvwSg0r6zZ6bDXxVlbnezcO-dk1qaoOp7nAyG00GDVQI',
          }}
          style={styles.bannerImage}
        />

        {/* Locations */}
        <View style={styles.section}>
          <View style={styles.inputGroup}>
            <Text style={styles.label}>Pickup Location</Text>
            <View style={styles.inputWrapper}>
              <Text style={[styles.inputIcon, { color: '#137fec' }]}>◎</Text>
              <TextInput
                style={styles.input}
                value={pickup}
                onChangeText={setPickup}
                placeholder="Enter pickup address"
                placeholderTextColor="#9ca3af"
              />
            </View>
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>Drop-off Location</Text>
            <View style={styles.inputWrapper}>
              <Text style={[styles.inputIcon, { color: '#137fec' }]}>📍</Text>
              <TextInput
                style={styles.input}
                value={dropoff}
                onChangeText={setDropoff}
                placeholder="Enter destination address"
                placeholderTextColor="#9ca3af"
              />
            </View>
          </View>
        </View>

        {/* Trip Type */}
        <View style={styles.tripTypeContainer}>
          <TouchableOpacity
            style={[
              styles.tripTypeButton,
              tripType === 'Single Trip' && styles.tripTypeButtonActive,
            ]}
            onPress={() => setTripType('Single Trip')}
          >
            <Text
              style={[
                styles.tripTypeText,
                tripType === 'Single Trip' && styles.tripTypeTextActive,
              ]}
            >
              Single Trip
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[
              styles.tripTypeButton,
              tripType === 'Round Trip' && styles.tripTypeButtonActive,
            ]}
            onPress={() => setTripType('Round Trip')}
          >
            <Text
              style={[
                styles.tripTypeText,
                tripType === 'Round Trip' && styles.tripTypeTextActive,
              ]}
            >
              Round Trip
            </Text>
          </TouchableOpacity>
        </View>

        {/* Date & Time */}
        <View style={styles.row}>
          <View style={[styles.inputGroup, { flex: 1 }]}>
            <Text style={styles.label}>Date</Text>
            <View style={styles.inputWrapper}>
              <Text style={[styles.inputIcon, { color: '#137fec' }]}>📅</Text>
              <TextInput
                style={styles.input}
                value={date}
                onChangeText={setDate}
              />
            </View>
          </View>
          <View style={{ width: 16 }} />
          <View style={[styles.inputGroup, { flex: 1 }]}>
            <Text style={styles.label}>Time</Text>
            <View style={styles.inputWrapper}>
              <Text style={[styles.inputIcon, { color: '#137fec' }]}>🕒</Text>
              <TextInput
                style={styles.input}
                value={time}
                onChangeText={setTime}
              />
            </View>
          </View>
        </View>

        {/* Duration */}
        <View style={[styles.inputGroup, { marginTop: 8 }]}>
          <Text style={styles.label}>Service Duration</Text>
          <View style={styles.inputWrapper}>
            <Text style={[styles.inputIcon, { color: '#137fec' }]}>⏳</Text>
            <TextInput
              style={styles.input}
              value={duration}
              onChangeText={setDuration}
              placeholder="e.g., 4 hours"
              placeholderTextColor="#9ca3af"
            />
          </View>
        </View>
      </ScrollView>

      {/* Footer Action */}
      <View style={styles.footer}>
        <TouchableOpacity style={styles.requestButton} activeOpacity={0.8}>
          <Text style={styles.requestButtonText}>Request Booking</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#f6f7f8',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: '#f6f7f8',
  },
  iconButton: {
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconText: {
    fontSize: 24,
    color: '#111418',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#111418',
  },
  scrollContent: {
    padding: 16,
    paddingBottom: 100, // Space for footer
    gap: 16,
  },
  bannerImage: {
    width: '100%',
    height: 200, // aspect-video approx
    borderRadius: 12,
    backgroundColor: '#e5e7eb',
  },
  section: {
    gap: 16,
  },
  inputGroup: {
    gap: 8,
  },
  label: {
    fontSize: 16,
    fontWeight: '500',
    color: '#111418',
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#e5e7eb', // zinc-200
    borderRadius: 8,
    height: 56, // h-14
    paddingHorizontal: 16,
    position: 'relative',
  },
  inputIcon: {
    fontSize: 20,
    marginRight: 12,
  },
  input: {
    flex: 1,
    fontSize: 16,
    color: '#111418',
    height: '100%',
  },
  tripTypeContainer: {
    flexDirection: 'row',
    backgroundColor: '#e4e4e7', // zinc-200
    borderRadius: 8,
    padding: 4,
    marginTop: 8,
    height: 48,
  },
  tripTypeButton: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 6,
  },
  tripTypeButtonActive: {
    backgroundColor: '#FFFFFF',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 1,
    elevation: 2,
  },
  tripTypeText: {
    fontSize: 14,
    fontWeight: '500',
    color: '#71717a', // zinc-500
  },
  tripTypeTextActive: {
    color: '#111418', // zinc-900
  },
  row: {
    flexDirection: 'row',
    marginTop: 8,
  },
  footer: {
    backgroundColor: '#f6f7f8',
    padding: 16,
    borderTopWidth: 1,
    borderTopColor: '#e5e7eb',
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
  },
  requestButton: {
    backgroundColor: '#137fec', // primary
    height: 56,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#137fec',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 4,
  },
  requestButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
});

export default HomeScreen;
