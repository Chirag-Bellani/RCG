import React, { useEffect, useState } from 'react';
import {
  View,
  ScrollView,
  TouchableOpacity,
  Image,
  Dimensions,
  FlatList,
  Text,
} from 'react-native';
import Icon from 'react-native-vector-icons/AntDesign';
import AddBusinessModal from '../business/addBusinessModal';
import AsyncStorage from '@react-native-async-storage/async-storage';
import BusinessCard from '../../components/cardComponent/businessCard';
import { useIsFocused, useNavigation } from '@react-navigation/native';
import { showMessage } from 'react-native-flash-message';
import BusinessCardSkeleton from '../../skeleton/businessCardSkeleton';
import FixedBottom from '../elements/fixedBottom';
import {
  businessData,
  handleAddBusiness,
  handleDeleteBusiness,
  handleUpdateBusiness,
} from '../../services';
import COLORS from '../../constants/color';

const { width } = Dimensions.get('window');

interface BusinessItem {
  id: number | string;
  bussiness_title?: string;
  address?: string;
  contact_no?: string;
  contact_email?: string;
  website?: string;
  description?: string;
  image_url?: string;
  [key: string]: any;
}

type UserBusinessProps = {
  profileType: string;
  userId: number;
};

const UserBusiness: React.FC<UserBusinessProps> = ({ profileType, userId }) => {
  const navigation = useNavigation();
  const [isAddBusinessModalVisible, setIsAddBusinessModalVisible] =
    useState(false);
  const [businessList, setBusinessList] = useState<BusinessItem[]>([]);
  const isFocused = useIsFocused();
  const [loading, setLoading] = useState(false);

  const toggleAddBusinessModal = () => {
    setIsAddBusinessModalVisible(!isAddBusinessModalVisible);
  };

  const handleBusinessData = async () => {
    try {
      setLoading(true);
      const response = await businessData('', userId);
      
      // FIX: Handle the response properly
      // The API likely returns {data: [...]} not just [...]
      let businessListData: BusinessItem[] = [];
      
      if (response && response.data) {
        businessListData = Array.isArray(response.data) ? response.data : [];
      } else if (Array.isArray(response)) {
        businessListData = response;
      }
      
      setBusinessList(businessListData);
    } catch (error) {
      console.error('Error fetching business data:', error);
      setBusinessList([]);
    } finally {
      setLoading(false);
    }
  };

  const addBusiness = async (businessData: any) => {
    try {
      setLoading(true);
      const userInfo = await AsyncStorage.getItem('userInfo');
      const userId = JSON.parse(userInfo || '{}').id;
      let document_file;

      if (businessData.businessLogo) {
        document_file = {
          uri: businessData.businessLogo,
          type: 'image/jpeg',
          name: 'document.jpg',
        };
      } else {
        const defaultImage = Image.resolveAssetSource(
          require('../../assets/image/icons/images.png'),
        ).uri;
        document_file = {
          uri: defaultImage,
          type: 'image/jpeg',
          name: 'document.jpg',
        };
      }

      let formData = new FormData();
      formData.append('user_id', userId);
      formData.append('bussiness_title', businessData.businessName);
      formData.append('address', businessData.officeAddress);
      formData.append('contact_no', businessData.mobileNumber);
      formData.append('website', businessData.websiteURL);
      formData.append('description', businessData.description);
      formData.append('contact_email', businessData.email);
      formData.append('bussines_category_ids', businessData.selectedCategory);
      formData.append('company_logo', document_file);

      const { success, message } = await handleAddBusiness(formData);
      if (success) {
        showMessage({
          message,
          description: '',
          type: 'success',
        });
        toggleAddBusinessModal();
        handleBusinessData();
      } else {
        showMessage({
          message,
          description: '',
          type: 'danger',
        });
      }
    } catch (error) {
      console.error('Error adding business:', error);
      showMessage({
        message: 'Failed to add business',
        description: '',
        type: 'danger',
      });
    } finally {
      setLoading(false);
    }
  };

  const updateBusiness = async (businessData: any) => {
    try {
      setLoading(true);
      const document_file = {
        uri: businessData.businessLogo,
        type: 'image/jpeg',
        name: 'document.jpg',
      };

      const formData = new FormData();
      formData.append('id', businessData.id);
      formData.append('bussiness_title', businessData.businessName ?? '');
      formData.append('address', businessData.officeAddress ?? '');
      formData.append('contact_no', businessData.mobileNumber ?? '');
      formData.append('contact_email', businessData.email ?? '');
      formData.append('website', businessData.websiteURL ?? '');
      formData.append('description', businessData.description ?? '');
      formData.append('bussines_category_ids', businessData.selectedCategory);
      formData.append('company_logo', document_file);

      const { success, message } = await handleUpdateBusiness(formData);

      if (success) {
        showMessage({
          message,
          description: '',
          type: 'success',
        });
        handleBusinessData();
      } else {
        showMessage({
          message,
          description: '',
          type: 'danger',
        });
      }
    } catch (error) {
      console.error('Error updating business:', error);
      showMessage({
        message: 'Failed to update business',
        description: '',
        type: 'danger',
      });
    } finally {
      setLoading(false);
    }
  };

  const deleteBusiness = async (id: number | string) => {
    try {
      setLoading(true);
      const { success, message } = await handleDeleteBusiness(id);
      if (success) {
        showMessage({
          message,
          description: '',
          type: 'success',
        });
        handleBusinessData();
      } else {
        showMessage({
          message,
          description: '',
          type: 'danger',
        });
      }
    } catch (error) {
      console.error('Error deleting business:', error);
      showMessage({
        message: 'Failed to delete business',
        description: '',
        type: 'danger',
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (isFocused) {
      handleBusinessData();
    }
  }, [isFocused]);

  if (loading) {
    return (
      <View
        style={{
          flex: 1,
          justifyContent: 'center',
          marginBottom: 50,
        }}
      >
        <FlatList
          data={[1, 1, 1]}
          showsVerticalScrollIndicator={false}
          renderItem={() => <BusinessCardSkeleton />}
          keyExtractor={(_, index) => `skeleton-${index}`}
        />
      </View>
    );
  }

  return (
    <View
      style={{
        marginTop: 20,
        height: '65%',
        position: 'relative',
      }}
    >
      <ScrollView style={{ marginTop: 0, marginBottom: 70 }}>
        {businessList && businessList.length > 0 ? (
          businessList.map(item => (
            <BusinessCard
              key={item.id}
              data={item}
              type={'ProfileBusiness'}
              profileType={profileType}
              onpress={() =>
                navigation.navigate('BusinessDetails', { business: item })
              }
              onDelete={() => deleteBusiness(item.id)}
              editBusinessData={updateBusiness}
            />
          ))
        ) : (
          <View style={{ padding: 20, alignItems: 'center' }}>
            <Text style={{ color: '#666', fontSize: 16 }}>
              No businesses found
            </Text>
          </View>
        )}
      </ScrollView>

      {profileType === 'User Profile' ? (
        <FixedBottom>
          <TouchableOpacity
            style={{
              backgroundColor: COLORS.primaryBackground,
              width: width * 0.2,
              height: width * 0.2,
              position: 'absolute',
              right: 20,
              borderRadius: 100,
              elevation: 15,
              justifyContent: 'center',
              alignItems: 'center',
            }}
            onPress={toggleAddBusinessModal}
          >
            <Icon name="plus" size={35} color="#FFF" />
          </TouchableOpacity>
        </FixedBottom>
      ) : null}

      <AddBusinessModal
        isModalVisible={isAddBusinessModalVisible}
        toggleModal={toggleAddBusinessModal}
        onAction={addBusiness}
      />
    </View>
  );
};

export default UserBusiness;