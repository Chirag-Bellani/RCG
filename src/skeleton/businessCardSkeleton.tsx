import React from 'react';
import { View, StyleSheet } from 'react-native';
import SkeletonPlaceholder from 'react-native-skeleton-placeholder';

const BusinessCardSkeleton = () => {
  return (
      <SkeletonPlaceholder>
    <View style={styles.card}>
        {/* Header Section */}
        <View style={styles.header}>
          {/* Placeholder for Logo */}
          <View style={styles.logoPlaceholder} />
          {/* Placeholder for Business Name */}
          <View style={styles.namePlaceholder} />
        </View>

        {/* Details Section */}
        <View style={styles.details}>
          {/* Address Placeholder */}
          <View style={styles.detailRow}>
            <View style={styles.iconPlaceholder} />
            <View style={styles.detailTextPlaceholder} />
          </View>
          {/* Contact Placeholder */}
          <View style={styles.detailRow}>
            <View style={styles.iconPlaceholder} />
            <View style={styles.detailTextPlaceholder} />
          </View>
          {/* Website Placeholder */}
          <View style={styles.detailRow}>
            <View style={styles.iconPlaceholder} />
            <View style={styles.detailTextPlaceholder} />
          </View>
          {/* Email Placeholder */}
          <View style={styles.detailRow}>
            <View style={styles.iconPlaceholder} />
            <View style={styles.detailTextPlaceholder} />
          </View>
        </View>
    </View>
      </SkeletonPlaceholder>
  );
};

const styles = StyleSheet.create({
  card: {
   
    borderRadius: 10,
    padding: 15,
    marginVertical: 5,
    marginHorizontal: 10,
    
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  logoPlaceholder: {
    width: 50,
    height: 50,
    borderRadius: 25,
    marginRight: 10,
  },
  namePlaceholder: {
    width: 150,
    height: 20,
    borderRadius: 4,
  },
  details: {
    marginTop: 15,
  },
  detailRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  iconPlaceholder: {
    width: 20,
    height: 20,
    borderRadius: 10,
    marginRight: 10,
  },
  detailTextPlaceholder: {
    width: 150,
    height: 14,
    borderRadius: 4,
  },
  actionContainer: {
    marginTop: 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  actionButtonPlaceholder: {
    width: '45%',
    height: 40,
    borderRadius: 8,
  },
});

export default BusinessCardSkeleton;
