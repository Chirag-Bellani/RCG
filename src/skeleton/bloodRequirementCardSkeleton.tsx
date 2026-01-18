import React, { useMemo } from 'react';
import { View, StyleSheet } from 'react-native';
import SkeletonPlaceholder from 'react-native-skeleton-placeholder';

const BloodRequirementCardSkeleton = () => {
  const skeletonItems = useMemo(
    () =>
      Array.from({ length: 3 }, (_, i) => ({
        key: `skeleton-detail-${i}`,
      })),
    [],
  );

  return (
    <SkeletonPlaceholder>
      <View style={styles.card}>
        {/* Header Section */}
        <View style={styles.headerContainer}>
          <View style={styles.bloodGroup} />
          <View style={styles.unitContainer}>
            <View style={styles.icon} />
            <View style={styles.smallText} />
          </View>
          <View style={styles.unitContainer}>
            <View style={styles.icon} />
            <View style={styles.smallText} />
          </View>
        </View>

        {/* Details Section */}
        <View style={styles.detailsContainer}>
          {skeletonItems.map(item => (
            <View key={item.key} style={styles.detailItem}>
              <View style={styles.icon} />
              <View style={styles.detailText} />
            </View>
          ))}
        </View>
      </View>
    </SkeletonPlaceholder>
  );
};

const styles = StyleSheet.create({
  card: {
    borderRadius: 10,
    marginHorizontal: 10,
    marginTop: 10,
    padding: 15,
  },
  headerContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  bloodGroup: {
    width: 50,
    height: 24,
    borderRadius: 4,
  },
  unitContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  icon: {
    width: 20,
    height: 20,
    borderRadius: 10,
    marginRight: 5,
  },
  smallText: {
    width: 50,
    height: 14,
    borderRadius: 4,
  },
  detailsContainer: {
    marginTop: 10,
  },
  detailItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  detailText: {
    marginLeft: 12,
    width: 150,
    height: 16,
    borderRadius: 4,
  },
});

export default BloodRequirementCardSkeleton;
