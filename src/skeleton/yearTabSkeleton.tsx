import React, { useMemo } from 'react';
import { View, StyleSheet } from 'react-native';
import SkeletonPlaceholder from 'react-native-skeleton-placeholder';

const YearTabSkeleton = ({ count = 3 }) => {
  // Generate a stable list of keys for skeleton tabs
  const skeletonItems = useMemo(() => {
    return Array.from({ length: count }, (_, index) => ({
      key: `skeleton-tab-${index}`,
    }));
  }, [count]);

  return (
    <SkeletonPlaceholder>
      <View style={styles.container}>
        {skeletonItems.map(item => (
          <View key={item.key} style={styles.tabSkeleton} />
        ))}
      </View>
    </SkeletonPlaceholder>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    paddingHorizontal: 10,
  },
  tabSkeleton: {
    width: 80,
    height: 32,
    borderRadius: 20,
    marginHorizontal: 6,
  },
});

export default YearTabSkeleton;
