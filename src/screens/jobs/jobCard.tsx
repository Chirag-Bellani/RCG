import React from 'react';
import {View, Text, Image, StyleSheet, Pressable} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import COLORS from '../../constants/color';

type JobCardProps = {
  // onPress: () => void;
  logo: string;
  position: string;
  companyName: string;
  location: string;
  salary: string;
  contact: string;
  experience: string;
};

const JobCard: React.FC<JobCardProps> = ({
  // onPress,
  logo,
  position,
  companyName,
  location,
  salary,
  contact,
  experience,
}) => {
  return (
    <Pressable  style={styles.card}>
      <View style={styles.header}>
        <Image source={{uri: logo}} style={styles.logo} />
        <View style={styles.jobDetails}>
          <Text style={styles.position}>{position}</Text>
          <Text style={styles.companyName}>{companyName}</Text>
        </View>
        <View style={styles.experienceContainer}>
          <Icon
            name="briefcase-outline"
            size={20}
            color={COLORS.primaryBackground}
          />
          <Text style={styles.experience}>{experience}</Text>
        </View>
      </View>
      <View style={styles.body}>
        <View style={styles.infoRow}>
          <Icon
            name="location-outline"
            size={20}
            color={COLORS.primaryBackground}
          />
          <Text style={styles.infoText}>{location}</Text>
        </View>
        <View style={styles.infoRow}>
          <Icon
            name="cash-outline"
            size={20}
            color={COLORS.primaryBackground}
          />
          <Text style={styles.infoText}>{salary}</Text>
        </View>
        <View style={styles.infoRow}>
          <Icon
            name="call-outline"
            size={20}
            color={COLORS.primaryBackground}
          />
          <Text style={styles.infoText}>{contact}</Text>
        </View>
      </View>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFF',
    borderRadius: 8,
    margin: 10,
    padding: 15,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    flexDirection: 'column',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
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
  position: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    flexShrink: 1,
  },
  companyName: {
    fontSize: 14,
    color: '#666',
    flexShrink: 1,
  },
  experienceContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    flexShrink: 1,
  },
  experience: {
    marginLeft: 5,
    fontSize: 14,
    color: '#666',
  },
  body: {
    flexDirection: 'column',
    marginTop: 10,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 5,
  },
  infoText: {
    marginLeft: 5,
    fontSize: 14,
    color: '#666',
    flexShrink: 1,
  },
});

export default JobCard;
