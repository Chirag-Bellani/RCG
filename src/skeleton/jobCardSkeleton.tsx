import React, { useMemo } from 'react';
import { View, StyleSheet } from 'react-native';
import SkeletonPlaceholder from 'react-native-skeleton-placeholder';

const JobCardSkeleton = () => {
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
        <View style={styles.header}>
          {/* Logo Placeholder */}
          <View
            style={{ flexDirection: 'row', width: '60%', alignItems: 'center' }}
          >
            <View style={styles.logo} />
            <View style={styles.jobDetails}>
              {/* Position Placeholder */}
              <View style={styles.skeletonText} />
              {/* Company Name Placeholder */}
              <View style={styles.skeletonText} />
            </View>
          </View>
          <View style={styles.experienceContainer}>
            {/* Experience Icon and Text Placeholder */}
            <View style={styles.icon} />
            <View style={styles.smallText} />
          </View>
        </View>

        {/* Body Section */}
        <View style={styles.body}>
          {skeletonItems.map(item => (
            <View key={item.key} style={styles.infoRow}>
              {/* Icon Placeholder */}
              <View style={styles.icon} />
              {/* Text Placeholder */}
              <View style={styles.infoText} />
            </View>
          ))}
        </View>
      </View>
    </SkeletonPlaceholder>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFF',
    borderRadius: 8,
    margin: 10,
    padding: 15,
    shadowColor: '#000',
    width: '100%',
  },
  header: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  logo: {
    width: 50,
    height: 50,
    borderRadius: 4,
  },
  jobDetails: {
    flex: 1,
    marginLeft: 10,
  },
  infoText: {
    height: 15,
    borderRadius: 4,
    marginBottom: 3,
    width: '50%',
  },
  skeletonText: {
    height: 15,
    borderRadius: 4,
    marginBottom: 5,
  },
  smallText: {
    height: 12,
    width: '40%',
    marginTop: 2,
  },
  experienceContainer: {
    width: '25%',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  icon: {
    width: 20,
    height: 20,
    borderRadius: 10,
  },
  body: {
    flexDirection: 'column',
    marginTop: 10,
    width: '100%',
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
    gap: 10,
  },
});

export default JobCardSkeleton;
