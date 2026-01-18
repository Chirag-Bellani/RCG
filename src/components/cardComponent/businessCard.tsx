import React, {useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  Pressable,
  TouchableOpacity,
  Alert,
} from 'react-native';
import Icon from 'react-native-vector-icons/FontAwesome';
import EditBusinessModal from '../../screens/business/editBusinessModal';
import COLORS from '../../constants/color';
import { businessData } from '../../services';

type data = {
  image_url: string;
  bussiness_title: string;
  address: string;
  contact_no: string;
  website: string;
  contact_email: string;
};

type BusinessCardProps = {
  data: {
    image_url: string;
    bussiness_title: string;
    address: string;
    contact_no: string;
    website: string;
    contact_email: string;
  };
  onpress: () => void;
  type?: string;
  onDelete: () => void;
  editBusinessData: (businessData: data) => void;
  profileType: string;
  
};

const BusinessCard: React.FC<BusinessCardProps> = ({
  data,
  onpress,
  type,
  onDelete,
  editBusinessData,
  profileType,
}) => {
  const [isEditBusinessModalVisible, setisEditBusinessModalVisible] =
    useState(false);

  const toggleEditBusinessModal = () => {
    setisEditBusinessModalVisible(!isEditBusinessModalVisible);
  };

  const handleDelete = () => {
    Alert.alert(
      'Confirm Deletion',
      'Are you sure you want to delete this business?',
      [
        {
          text: 'Cancel',
          style: 'cancel',
        },
        {
          text: 'Delete',
          onPress: onDelete,
        },
      ],
      {cancelable: false},
    );
  };

  const handleBusinessUpdate = (businessDat:data) => {
    editBusinessData(businessDat);
    toggleEditBusinessModal()
  };

  return (
    <>
      <Pressable style={styles.card} onPress={onpress}>
        <View style={styles.header}>
          <Image source={{uri: data.image_url}} style={styles.logo} />
          <Text style={styles.businessName}>{data.bussiness_title}</Text>
        </View>
        <View style={styles.details}>
          <View style={styles.detailRow}>
            <Icon
              name="map-marker"
              size={20}
              color={COLORS.primaryBackground}
            />
            <Text style={styles.detailText}>{data.address}</Text>
          </View>
          <View style={styles.detailRow}>
            <Icon name="phone" size={20} color={COLORS.primaryBackground} />
            <Text style={styles.detailText}>{data.contact_no}</Text>
          </View>
          <View style={styles.detailRow}>
            <Icon name="globe" size={20} color={COLORS.primaryBackground} />
            <Text style={styles.detailText}>{data.website}</Text>
          </View>
          <View style={styles.detailRow}>
            <Icon name="envelope" size={20} color={COLORS.primaryBackground} />
            <Text style={styles.detailText}>{data.contact_email}</Text>
          </View>
        </View>
        {type === 'ProfileBusiness' && (
          <>
            {profileType === 'User Profile' && (
              <View style={styles.actionContainer}>
                <TouchableOpacity
                  style={[styles.actionButton]}
                  onPress={toggleEditBusinessModal}>
                  <Icon
                    name="edit"
                    size={20}
                    color="#FFF"
                    style={styles.actionIcon}
                  />
                  <Text style={[styles.actionText]}>Edit</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={styles.actionButton}
                  onPress={handleDelete}>
                  <Icon
                    name="trash"
                    size={20}
                    color="#FFF"
                    style={styles.actionIcon}
                  />
                  <Text style={styles.actionText}>Delete</Text>
                </TouchableOpacity>
              </View>
            )}
          </>
        )}
      </Pressable>
      <EditBusinessModal
        toggleBusinessModal={toggleEditBusinessModal}
        isBusinessModalVisible={isEditBusinessModalVisible}
        business={data}
        onBusinessUpdate={handleBusinessUpdate}
      />
    </>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 15,
    marginVertical: 10,
    marginHorizontal: 20,
    elevation: 5,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowOffset: {width: 0, height: 2},
    shadowRadius: 8,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  logo: {
    width: 50,
    height: 50,
    borderRadius: 25,
    marginRight: 10,
  },
  businessName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#000',
  },
  details: {
    marginTop: 10,
  },
  detailRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 5,
  },
  detailText: {
    marginLeft: 10,
    fontSize: 14,
    color: '#666',
  },
  actionContainer: {
    marginTop: 10,
    padding: 2,
    borderRadius: 10,
    //borderColor: '#fc9700',
    //borderStyle: 'dotted',
    //borderWidth: 1.5,
    flexDirection: 'row',
    width: '100%',
    alignSelf: 'center',
    height: 43,
    justifyContent: 'space-between',
  },
  actionButton: {
    width: '45%',
    borderRadius: 10,
    backgroundColor: COLORS.primaryBackground,
    alignSelf: 'center',
    alignItems: 'center',
    justifyContent: 'center',
    height: 37,
    flexDirection: 'row',
  },
  actionIcon: {
    marginRight: 5,
    color: '#fff',
  },
  actionText: {
    color: '#fff',
    fontSize: 13,
    fontWeight: '400',
  },
});

export default BusinessCard;
