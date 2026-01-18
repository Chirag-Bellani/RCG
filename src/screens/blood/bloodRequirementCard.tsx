import React from 'react';
import {View, Text, StyleSheet} from 'react-native';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';


type BloodRequirementCardProps = {
  bloodGroup: string;
  contact: string;
  personName: string;
  address: string;
  urgency?: string;
  unit: string;
};


const BloodRequirementCard: React.FC<BloodRequirementCardProps> = ({
  bloodGroup,
  contact,
  personName,
  address,
  urgency,
  unit,
}) => {
  return (
    <View style={styles.card}>
      <View style={styles.headerContainer}>
        <Text style={styles.bloodGroupText}>{bloodGroup}</Text>
        <View style={styles.unitContainer}>
          <MaterialIcons name="water-drop" size={20} color="#D32F2F" />
          <Text style={styles.detailsText}>{unit} Unit</Text>
        </View>
        <View style={styles.urgencyContainer}>
          <MaterialIcons name="priority-high" size={20} color="#D32F2F" />
          <Text style={styles.urgencyText}>{urgency}</Text>
        </View>
      </View>
      <View style={styles.detailsContainer}>
        <View style={styles.detailItem}>
          <MaterialIcons name="person" size={20} color="#000" />
          <Text style={styles.detailsText}>{personName}</Text>
        </View>
        <View style={styles.detailItem}>
          <MaterialIcons name="location-on" size={20} color="#000" />
          <Text style={styles.detailsText}>{address}</Text>
        </View>
        <View style={styles.detailItem}>
          <MaterialIcons name="call" size={20} color="#000" />
          <Text style={styles.detailsText}>{contact}</Text>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFF',
    borderRadius: 10,
    marginHorizontal: 10,
    marginTop: 10,
    padding: 15,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.3,
    shadowRadius: 3,
    elevation: 2,
  },
  headerContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  bloodGroupText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#D32F2F',
  },
  urgencyContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FDECEA',
    paddingVertical: 4,
    paddingHorizontal: 8,
    borderRadius: 5,
  },
  unitContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FDECEA',
    paddingVertical: 4,
    paddingHorizontal: 8,
    borderRadius: 5,
  },
  urgencyText: {
    marginLeft: 4,
    fontSize: 14,
    color: '#D32F2F',
  },
  detailsContainer: {
    marginTop: 10,
  },
  detailItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  detailsText: {
    marginLeft: 12,
    fontSize: 16,
    color: '#555',
  },
});

export default BloodRequirementCard;
