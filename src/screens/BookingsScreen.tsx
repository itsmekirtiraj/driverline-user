import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Image,
  FlatList,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';

interface Booking {
  id: string;
  title: string;
  date: string;
  price: string;
  status: 'Completed' | 'Cancelled' | 'In Progress';
  imageUrl: string;
  type: 'Past' | 'Ongoing';
}

const mockBookings: Booking[] = [
  {
    id: '1',
    title: 'City Center to Airport',
    date: '28 Oct 2023, 10:30 AM',
    price: '$42.00',
    status: 'Completed',
    imageUrl:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDpmK9n9AJ_RuoGlrrl5002smed69696w8xKbifhAeEcMb8buYIr-ER8kY9DJi9fsDODgLoJX4QKYgY_W4euJhNL-fagVEulwUo5CXTtq9i50xGZj9z1tB53nHfN0dAPblX3VUIsy1bWG3pKkpADz5g1WDYEInr8heRJrZH_cfwuK4MSQqt_Vjln45SzI-QFmXFRgUz6CTfxhy5wmcfRpr4iqyCvUVs_jJZAflBCeDQAhKau7s2YCPAxtKl9LlHxb9RD6poWVkUspI',
    type: 'Past',
  },
  {
    id: '2',
    title: '123 Main St to 456 Oak Ave',
    date: '25 Oct 2023, 09:15 AM',
    price: '$25.50',
    status: 'Cancelled',
    imageUrl:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuA7sxRwBu2yas661bblcl01qYnGAjzAvjYEwJe0m9ZwuxpMb7NtBoQb6E7q0GV-FxHSZC8R2VdzIzb0LRCHhxjp05oPcbhL6Qzq_ynVH2y2sEp5C1EClnswoTFfuhbRnT_irJwJbtpDkBDw0mgA94qtfFmkFX5TsPFERJqXWjdX8AEwrCx4z99O5yyjjnHrxZ9UAl3efIf5-Mf4UnMGi9khjVZoiUFJVgQSS-L_WHoc11erW8bf_DNepdURwUICsoFw30G7mlqe1Hc',
    type: 'Past',
  },
  {
    id: '3',
    title: '789 Pine Ln to 101 Maple Rd',
    date: '22 Oct 2023, 08:00 PM',
    price: '$18.75',
    status: 'Completed',
    imageUrl:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBrP0Iy04PMBTiCWeZVFKAYTe_qhlA7O_C9YKxRPDKg2VPblqZ_Pd7uQUSMMvhvlOBg1OVybRYXeWPpPddK9SNqizJ_kKZvsLEoeMSjWjTSbuZE6HXmGHztuxZoB9CTdofJ5nYJ3Ds8FURd-unIXdR_V7bIPumnOkGvR9oDd1GoyNL4Bl89okubjmDw9FnACSlaLlOt9Y92udfyzFDBKmO4StXqP6MPTYWFY6O_E5OKFQxZ6Jg_Acb7EjO8q26rxz1DLHJgBYdM-wU',
    type: 'Past',
  },
  {
    // Added an ongoing booking to test the filter
    id: '4',
    title: 'Central Park to Times Square',
    date: 'Today, 05:00 PM',
    price: '$15.00',
    status: 'In Progress',
    imageUrl:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBasbVNz6VH9zjbIEvkdQ7gRAEdElCCU4blkx1hhPZSfAi-zwcOZ19gm7Z8fwEMdCs5go-CX8dE0FTKDUCDCBnyx_cffhKlaIoFzJ5kYb8dO7BmsQk-hv5QCnvx1qcJel3xV0wdgwrr5Sav8hGyT2kD0ByHhugfA5yy4F2mtaJw4VIXqGUNwqPhqYtevVhAVUvSWQe82BW7BqTRaD-fUYn4khfF1IpITQjfvwSg0r6zZ6bDXxVlbnezcO-dk1qaoOp7nAyG00GDVQI',
    type: 'Ongoing',
  },
];

const BookingsScreen = () => {
  const [filter, setFilter] = useState<'Ongoing' | 'Past'>('Past');
  const navigation = useNavigation();

  const filteredBookings = mockBookings.filter(
    booking => booking.type === filter,
  );

  const getStatusColor = (status: Booking['status']) => {
    switch (status) {
      case 'Completed':
        return { bg: 'rgba(40, 167, 69, 0.1)', text: '#28A745' };
      case 'Cancelled':
        return { bg: 'rgba(220, 53, 69, 0.1)', text: '#DC3545' };
      case 'In Progress':
        return { bg: 'rgba(0, 123, 255, 0.1)', text: '#007BFF' };
      default:
        return { bg: '#e9ecef', text: '#6c757d' };
    }
  };

  const renderItem = ({ item }: { item: Booking }) => {
    const { bg, text } = getStatusColor(item.status);
    return (
      <TouchableOpacity style={styles.card} activeOpacity={0.8}>
        <View style={styles.cardContent}>
          <View style={styles.cardInfo}>
            <View style={{ gap: 4 }}>
              <Text style={styles.bookingTitle} numberOfLines={1}>
                {item.title}
              </Text>
              <Text style={styles.bookingDate}>{item.date}</Text>
              <Text style={styles.bookingPrice}>{item.price}</Text>
            </View>
            <View style={styles.statusContainer}>
              <View style={[styles.statusBadge, { backgroundColor: bg }]}>
                <Text style={[styles.statusText, { color: text }]}>
                  {item.status}
                </Text>
              </View>
            </View>
          </View>
          <View style={styles.cardImageContainer}>
            <Image
              source={{ uri: item.imageUrl }}
              style={styles.cardImage}
              resizeMode="cover"
            />
          </View>
        </View>
      </TouchableOpacity>
    );
  };

  return (
    <SafeAreaView style={styles.container} edges={['top', 'left', 'right']}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>My Bookings</Text>
      </View>

      {/* Filter Tabs */}
      <View style={styles.tabsContainer}>
        <View style={styles.tabsWrapper}>
          <TouchableOpacity
            style={[styles.tab, filter === 'Ongoing' && styles.activeTab]}
            onPress={() => setFilter('Ongoing')}
          >
            <Text
              style={[
                styles.tabText,
                filter === 'Ongoing' && styles.activeTabText,
              ]}
            >
              Ongoing
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.tab, filter === 'Past' && styles.activeTab]}
            onPress={() => setFilter('Past')}
          >
            <Text
              style={[
                styles.tabText,
                filter === 'Past' && styles.activeTabText,
              ]}
            >
              Past
            </Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* List */}
      <FlatList
        data={filteredBookings}
        renderItem={renderItem}
        keyExtractor={item => item.id}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>
              No {filter.toLowerCase()} bookings found.
            </Text>
          </View>
        }
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F9FA', // background-light
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: 'rgba(248, 249, 250, 0.8)', // bg-background-light/80
  },
  backButton: {
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
  backButtonText: {
    fontSize: 24,
    color: '#212529', // text-primary-light
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#212529', // text-primary-light
  },
  placeholderIcon: {
    width: 40,
    height: 40,
  },
  tabsContainer: {
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  tabsWrapper: {
    flexDirection: 'row',
    height: 44,
    backgroundColor: 'rgba(229, 231, 235, 0.5)', // bg-gray-200/50
    borderRadius: 8,
    padding: 4,
  },
  tab: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 6,
  },
  activeTab: {
    backgroundColor: '#137fec', // primary
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 1,
    elevation: 1,
  },
  tabText: {
    fontSize: 14,
    fontWeight: '500',
    color: '#6C757D', // text-secondary-light
  },
  activeTabText: {
    color: '#FFFFFF',
  },
  listContent: {
    padding: 16,
    paddingTop: 4,
    paddingBottom: 100, // Space for footer
    gap: 16,
  },
  card: {
    backgroundColor: '#FFFFFF', // card-light
    borderRadius: 8,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 2,
    marginBottom: 16,
  },
  cardContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'stretch',
    gap: 16,
  },
  cardInfo: {
    flex: 2,
    justifyContent: 'space-between',
    gap: 12,
  },
  bookingTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#212529', // text-primary-light
    lineHeight: 20,
  },
  bookingDate: {
    fontSize: 14,
    color: '#6C757D', // text-secondary-light
  },
  bookingPrice: {
    fontSize: 14,
    fontWeight: '600',
    color: '#212529', // text-primary-light
  },
  statusContainer: {
    flexDirection: 'row',
  },
  statusBadge: {
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 9999, // full
    alignItems: 'center',
    justifyContent: 'center',
  },
  statusText: {
    fontSize: 12,
    fontWeight: '500',
  },
  cardImageContainer: {
    flex: 1,
    height: 100, // Fixed height to match aspect
  },
  cardImage: {
    width: '100%',
    height: '100%',
    borderRadius: 8,
    backgroundColor: '#e9ecef',
  },
  emptyContainer: {
    padding: 24,
    alignItems: 'center',
  },
  emptyText: {
    color: '#6C757D',
    fontSize: 16,
  },
});

export default BookingsScreen;
