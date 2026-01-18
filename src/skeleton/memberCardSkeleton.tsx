import { View, StyleSheet } from 'react-native';
import React from 'react';
import SkeletonPlaceholder from 'react-native-skeleton-placeholder';

const MemberCardSkeleton = () => {
  return (
    <SkeletonPlaceholder speed={1000}>
      <View style={skeleton.card}>
        {/* Image Section */}
        <View style={skeleton.skeletonImage} />
        <View style={skeleton.info}>
          <View style={skeleton.lgLine} />
          <View style={skeleton.smLine} />
          <View style={skeleton.lgLine} />
        </View>
      </View>
    </SkeletonPlaceholder>
  );
};

const skeleton = StyleSheet.create({
  card: {
    marginTop: 7,
    padding: 12,
    backgroundColor: '#FFF',
    width: '95%',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 20,
  },

  info: {
    width: '80%',
    height: 60,
  },
  skeletonImage: {
    width: 70,
    height: 70,
    borderRadius: 10,
  },

  smLine: {
    width: '50%',
    height: 15,
    borderRadius: 5,
    marginTop: 5,
  },
  lgLine: {
    width: '80%',
    height: 15,
    borderRadius: 5,
    marginTop: 5,
  },
});

export default MemberCardSkeleton;
