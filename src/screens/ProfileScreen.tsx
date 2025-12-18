import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Image,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { signOut } from 'aws-amplify/auth';
import {
  CityIcon,
  MobileIcon,
  PasswordIcon,
  ProfileIcon,
} from '../components/icons';

const ProfileScreen = () => {
  const navigation = useNavigation();

  const handleSignOut = async () => {
    try {
      await signOut();
    } catch (error) {
      console.error('Error signing out', error);
    }
  };

  const MenuItem = ({
    icon,
    label,
    value,
    onPress,
    isSecurity = false,
  }: {
    icon: string;
    label: string;
    value?: string;
    onPress?: () => void;
    isSecurity?: boolean;
  }) => (
    <TouchableOpacity
      style={styles.menuItem}
      onPress={onPress}
      activeOpacity={0.7}
    >
      <View style={styles.menuItemLeft}>
        <View style={styles.iconContainer}>
          {icon === '👤' ? (
            <ProfileIcon color={'black'} height={24} width={24} />
          ) : icon === '📞' ? (
            <MobileIcon color={'black'} height={24} width={24} />
          ) : icon === '🏙️' ? (
            <CityIcon color={'black'} height={24} width={24} />
          ) : icon === '🔒' ? (
            <PasswordIcon color={'black'} height={24} width={24} />
          ) : null}
        </View>
        <View style={styles.menuTextContainer}>
          <Text style={styles.menuLabel} numberOfLines={1}>
            {label}
          </Text>
          {value && (
            <Text style={styles.menuValue} numberOfLines={2}>
              {value}
            </Text>
          )}
        </View>
      </View>
      <View style={styles.menuItemRight}>
        <Text style={styles.chevron}>›</Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container} edges={['top', 'left', 'right']}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Profile</Text>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* Profile Header */}
        <View style={styles.profileHeader}>
          <View style={styles.avatarContainer}>
            <Image
              source={{
                uri: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBxCbO6zI4DDm8rWFgFwSZsOB5AtRzWW8HKdhrGfEZTO-3HDJfu1Wbp_VUJCnmSBMn63srwpq3SsRco8uwxkxXwMBa-LJox5_YnB3vPs4MstX_Hrgrm_LGdW5mUt7dqmOZ3wIk3Gu_lnB1AC9PD5GiBp9gC4umHCybQ7-Nph4nmjq3E54QNZvNJ14FiO8hff8Ho4TkaSQP7Gpch3GipfcLyRVOXu2Dz0rVdrSrSWs4XqbiziyC9C9JSLxKt0iElQYBNnGciyGu05hI',
              }}
              style={styles.avatar}
            />
            <Text style={styles.userName}>Jane Doe</Text>
          </View>
          <TouchableOpacity style={styles.editButton}>
            <Text style={styles.editButtonText}>Edit Photo</Text>
          </TouchableOpacity>
        </View>

        {/* Personal Details */}
        <View style={styles.section}>
          <MenuItem icon="👤" label="Name" value="Jane Doe" />
          <View style={styles.separator} />
          <MenuItem icon="📞" label="Mobile Number" value="+1 123-456-7890" />
          <View style={styles.separator} />
          <MenuItem icon="🏙️" label="City" value="New York" />
        </View>

        {/* Security Section */}
        <View style={[styles.section, { marginTop: 16 }]}>
          <MenuItem icon="🔒" label="Reset Password" isSecurity />
        </View>

        {/* Logout Button */}
        <View style={styles.logoutContainer}>
          <TouchableOpacity style={styles.logoutButton} onPress={handleSignOut}>
            <Text style={styles.logoutButtonText}>Log Out</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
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
  backButton: {
    width: 48,
    height: 48,
    alignItems: 'center',
    justifyContent: 'center',
  },
  backButtonText: {
    fontSize: 24,
    color: '#111418',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#111418',
    textAlign: 'center',
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 40,
  },
  profileHeader: {
    alignItems: 'center',
    padding: 16,
    gap: 16,
  },
  avatarContainer: {
    alignItems: 'center',
    gap: 16,
  },
  avatar: {
    width: 128,
    height: 128,
    borderRadius: 64,
    backgroundColor: '#e5e7eb',
  },
  userName: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#111418',
  },
  editButton: {
    backgroundColor: 'rgba(19, 127, 236, 0.2)', // primary/20
    paddingHorizontal: 16,
    height: 40,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    minWidth: 84,
    width: '100%',
    maxWidth: 480,
  },
  editButtonText: {
    color: '#137fec', // primary
    fontSize: 14,
    fontWeight: 'bold',
  },
  section: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    marginHorizontal: 16,
    padding: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 8,
    minHeight: 72,
  },
  menuItemLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
    flex: 1,
  },
  iconContainer: {
    width: 48,
    height: 48,
    borderRadius: 8,
    backgroundColor: 'rgba(224, 226, 228, 0.2)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  menuIcon: {
    fontSize: 24,
    color: '#137fec',
  },
  menuTextContainer: {
    justifyContent: 'center',
    flex: 1,
  },
  menuLabel: {
    fontSize: 16,
    fontWeight: '500',
    color: '#111418',
  },
  menuValue: {
    fontSize: 14,
    color: '#6b7280', // text-secondary
    marginTop: 2,
  },
  menuItemRight: {
    marginLeft: 8,
  },
  chevron: {
    fontSize: 24,
    color: '#9ca3af',
  },
  separator: {
    height: 1,
    backgroundColor: '#e5e7eb',
    marginLeft: 16,
  },
  logoutContainer: {
    marginTop: 32,
    paddingHorizontal: 16,
  },
  logoutButton: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    height: 56,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  logoutButtonText: {
    color: '#ef4444', // red-500
    fontSize: 16,
    fontWeight: '500',
  },
});

export default ProfileScreen;
