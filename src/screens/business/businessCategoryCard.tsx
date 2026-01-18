// Card.tsx
import { useNavigation, NavigationProp } from '@react-navigation/native';
import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import Icon from 'react-native-vector-icons/FontAwesome';
import COLORS from '../../constants/color';

// Define the BusinessCategory type
interface BusinessCategory {
  id: number;
  name: string;
  [key: string]: any; // for any extra fields
}

interface BusinessCardProps {
  BusinessData: BusinessCategory;
}

const BusinessCard: React.FC<BusinessCardProps> = ({ BusinessData }) => {
  const navigation = useNavigation<NavigationProp<any>>();

  return (
    <TouchableOpacity
      style={styles.card}
      onPress={() =>
        navigation.navigate('BusinessList', { type: BusinessData })
      }
    >
      <ScrollView>
        <View style={styles.cardContent}>
          <View style={{ flexDirection: 'row' }}>
            <Text style={styles.title}>{BusinessData.name}</Text>
          </View>
          <View style={styles.rightContent}>
            <Icon
              name="chevron-right"
              size={20}
              color={COLORS.primaryBackground}
            />
          </View>
        </View>
      </ScrollView>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fff',
    borderRadius: 8,
    marginVertical: 5,
    padding: 15,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  cardContent: {
    flexDirection: 'row',
  },
  title: {
    fontSize: 16,
    color: '#333',
  },
  rightContent: {
    alignItems: 'flex-end',
    justifyContent: 'flex-end',
    flex: 1,
  },
  count: {
    fontSize: 16,
    color: '#FFA500',
    marginRight: 10,
  },
});

export default BusinessCard;
