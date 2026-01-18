import React from 'react';
import { View, StyleSheet } from 'react-native';
import SkeletonPlaceholder from 'react-native-skeleton-placeholder';

const MeetingCardSkeleton = () => {
    return (
            <SkeletonPlaceholder>
        <View style={styles.card}>
                {/* Header Section */}
                <View style={styles.headerContainer}>
                    {/* Title Placeholder */}
                    <View style={styles.titlePlaceholder} />
                    {/* Status Placeholder */}
                    <View style={styles.statusPlaceholder} />
                </View>

                {/* Details Section */}
                <View style={styles.detailsContainer}>
                    {/* Date Placeholder */}
                    <View style={styles.detailItem}>
                        <View style={styles.iconPlaceholder} />
                        <View style={styles.detailTextPlaceholder} />
                    </View>
                    {/* Time Placeholder */}
                    <View style={styles.detailItem}>
                        <View style={styles.iconPlaceholder} />
                        <View style={styles.detailTextPlaceholder} />
                    </View>
                    {/* Location Placeholder */}
                    <View style={styles.detailItem}>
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
        backgroundColor: '#FFF',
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
    titlePlaceholder: {
        width: 150,
        height: 20,
        borderRadius: 4,
    },
    statusPlaceholder: {
        width: 80,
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
    iconPlaceholder: {
        width: 20,
        height: 20,
        borderRadius: 10,
        marginRight: 12,
    },
    detailTextPlaceholder: {
        width: 150,
        height: 16,
        borderRadius: 4,
    },
});

export default MeetingCardSkeleton;
