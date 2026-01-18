import React from 'react';
import { ScrollView, TouchableOpacity, Text, StyleSheet } from 'react-native';
import YearTabSkeleton from '../skeleton/yearTabSkeleton';
import COLORS from '../constants/color';

type YearRange = {
  id: number;
  name: number | string;
};  

const YearTabs: React.FC<{
  yearRanges: YearRange[];
  selectedYearId: number | null;
  onYearSelect: (yearId: number) => void;
  loading?: boolean;
  style?: any;
}> = ({
  yearRanges = [],
  selectedYearId,
  onYearSelect,
  loading = false,
  style = {},
}) => {
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={[styles.tabScroll, style]}
    >
      {loading ? (
        <YearTabSkeleton count={Math.max(yearRanges.length, 3)} />
      ) : (
        yearRanges.map(range => (
          <TouchableOpacity
            key={range.id}
            style={[
              styles.tabItem,
              selectedYearId === range.id && styles.tabItemActive,
            ]}
            onPress={() => onYearSelect(range.id)}
          >
            <Text
              style={[
                styles.tabItemText,
                selectedYearId === range.id && styles.tabItemTextActive,
              ]}
            >
              {range?.name}
            </Text>
          </TouchableOpacity>
        ))
      )}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  tabScroll: {
    paddingHorizontal: 10,
  },
  tabItem: {
    paddingVertical: 8,
    paddingHorizontal: 16,
    marginHorizontal: 6,
    borderRadius: 20,
    backgroundColor: '#eee',
  },
  tabItemActive: {
    backgroundColor: COLORS.primaryBackground,
  },
  tabItemText: {
    color: '#444',
    fontSize: 14,
  },
  tabItemTextActive: {
    color: COLORS.secondaryTextColor,
    fontWeight: 'bold',
  },
  tabSkeleton: {
    width: 80,
    height: 32,
    borderRadius: 20,
    marginHorizontal: 6,
    backgroundColor: '#ddd',
  },
});

export default YearTabs;
