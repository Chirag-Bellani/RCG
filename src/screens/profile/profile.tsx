import React, { useEffect, useContext, useState } from 'react';
import {
  View,
  StyleSheet,
  Image,
  ImageBackground,
  TouchableOpacity,
  Text,
  ScrollView,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import HOFModule from './hof';
import HOFEDITModule from './editProfileModal';
import UserBusiness from './userBusiness';
import Feather from 'react-native-vector-icons/Feather';
import { AuthContext } from '../../context/authContext';
import { fetchProfileDetail } from '../../services';
import COLORS from '../../constants/color';
import { BottomTabScreenProps } from '../../navigation/navigationType';

const Profile: React.FC<BottomTabScreenProps<'Profile'>> = props => {
  const { logout } = useContext(AuthContext);
  const [isEditModalVisible, setIsEditModalVisible] = useState(false);

  const [active, setActive] = useState(true);
  const [edit, setEdit] = useState(false);
  const [userData, setUserData] = useState({});
  const [profileList, setProfileList] = useState([]);
  const [loading, setLoading] = useState(true);

  const toggleEditModal = () => {
    setIsEditModalVisible(!isEditModalVisible);
  };
  const handleCloseModal = () => {
    setEdit(false);
    setIsEditModalVisible(false);
  };

  const handleProfileData = async () => {
    const userInfo = await AsyncStorage.getItem('userInfo');
    const userId = JSON.parse(userInfo as string).id;
    try {
      const profileList = await fetchProfileDetail(userId);
      setProfileList(profileList);
    } finally {
      setLoading(false);
    }
  };

  const getProfile = async () => {
    try {
      const getUser = await AsyncStorage.getItem('userInfo');

      if (getUser) {
        const user = JSON.parse(getUser);
        const updatedUser = {
          ...user,
          additionalField: 'newValue', // Example of adding/updating fields
        };

        setUserData(updatedUser);
        console.log(updatedUser);

        // Update the user data in AsyncStorage
        await AsyncStorage.setItem('userInfo', JSON.stringify(updatedUser));
      }
    } catch (error) {
      console.error('Failed to fetch and update user data', error);
    }
  };

  useEffect(() => {
    getProfile();
    handleProfileData();
  }, []);
  const detail = profileList?.get_selected_member_detail;

  let bloodDonationValue = 'N/A';
  if (detail?.is_blood_donor === 1) {
    bloodDonationValue = 'Yes';
  } else if (detail?.is_blood_donor === 0) {
    bloodDonationValue = 'No';
  }

  const HOF = [
    {
      title: 'Full Name',
      value: profileList?.name ? `${profileList.name}` : 'N/A',
    },
    {
      title: 'Rotray Id',
      value: profileList?.get_selected_member_detail?.rotary_id || 'N/A',
    },
    { title: 'Mobile Number', value: profileList.mobile_no || 'N/A' },
    { title: 'Email Address', value: profileList.email || 'N/A' },
    {
      title: 'Date of Birth',
      value: profileList?.get_selected_member_detail?.dob_dmy || 'N/A',
    },
    {
      title: 'Date of Anniversary',
      value: profileList?.get_selected_member_detail?.doa_dmy || 'N/A',
    },
    {
      title: 'Interested in Blood Donation',
      value: bloodDonationValue,
    },
  ];

  return (
    <>
      <View
        style={[
          styles.header,
          {
            paddingHorizontal: 0,
            height: '20%',
            zIndex: 9999,
          },
        ]}
      >
        <View
          style={{
            flexDirection: 'row',
            justifyContent: 'space-between',
            width: '100%',
            height: 50,
            alignContent: 'center',
            alignItems: 'center',
            alignSelf: 'center',
            marginTop: 30,
            paddingHorizontal: 20,
          }}
        >
          <Text style={styles.title}>My Profile</Text>
          <TouchableOpacity onPress={logout}>
            <Feather name="power" size={24} color="#fff" />
          </TouchableOpacity>
        </View>
      </View>

      <View style={[styles.layout]}>
        <View style={[styles.body, { zIndex: 999999 }]}>
          {!edit && (
            <View
              style={{
                marginTop: 20,
                padding: 2,
                borderRadius: 10,
                borderColor: COLORS.primaryBackground,
                borderStyle: 'dotted',
                borderWidth: 1.5,
                flexDirection: 'row',
                width: '70%',
                alignSelf: 'center',
                height: 48,
                justifyContent: 'space-between',
              }}
            >
              <TouchableOpacity
                onPress={() => setActive(true)}
                style={{
                  backgroundColor: active
                    ? COLORS.primaryBackground
                    : '#fc970000',
                  width: '45%',
                  borderRadius: 10,
                  alignSelf: 'center',
                  alignItems: 'center',
                  justifyContent: 'center',
                  alignContent: 'center',
                  height: 37,
                }}
              >
                <View>
                  <Text
                    style={{
                      color: active ? '#FFF' : COLORS.primaryBackground,
                      fontSize: 14,
                      fontWeight: '400',
                    }}
                  >
                    About
                  </Text>
                </View>
              </TouchableOpacity>
              <TouchableOpacity
                onPress={() => setActive(false)}
                style={{
                  backgroundColor: !active
                    ? COLORS.primaryBackground
                    : '#fc970000',
                  width: '45%',
                  borderRadius: 10,
                  alignSelf: 'center',
                  alignItems: 'center',
                  justifyContent: 'center',
                  alignContent: 'center',
                  height: 37,
                }}
              >
                <View>
                  <Text
                    style={{
                      color: !active ? '#FFF' : COLORS.primaryBackground,
                      fontSize: 14,
                      fontWeight: '400',
                    }}
                  >
                    Business
                  </Text>
                </View>
              </TouchableOpacity>
            </View>
          )}
          {active && !edit && <HOFModule HOF={HOF} />}
          {active && edit && (
            <HOFEDITModule
              dataUser={userData}
              setUserDataSetUpdate={[]}
              toggleModal={handleCloseModal}
              isModalVisible={isEditModalVisible}
              onAction={handleProfileData}
              profileData={profileList}
            />
          )}
          {!active && !edit && (
            <UserBusiness profileType={'User Profile'} userId={userData?.id} />
          )}
        </View>
      </View>
      <View
        style={{
          width: '100%',
          height: 400,
          flex: 1,
          position: 'absolute',
          zIndex: -1,
        }}
      >
        <ScrollView>
          <ImageBackground
            style={{
              width: '100%',
              height: 400,
              position: 'relative',
              backgroundColor: COLORS.primaryBackground,
            }}
            source={require('../../assets/image/splace-screenauth.png')}
            resizeMode="stretch"
          >
            <ImageBackground
              style={{
                width: 165,
                height: 165,
                marginTop: '20%',
                justifyContent: 'center',
                alignItems: 'center',
                alignSelf: 'center',
              }}
              source={require('../../assets/image/Group8182.png')}
            >
              {loading ? (
                <Image
                  source={require('../../assets/image/General-group-DP.jpg')} // Loading image
                  blurRadius={7} // Blur effect for the loading image
                  style={{
                    width: 140,
                    height: 140,
                    borderRadius: 110,
                    justifyContent: 'center',
                    alignItems: 'center',
                    alignSelf: 'center',
                  }}
                />
              ) : (
                <Image
                  source={
                    profileList.get_selected_member_detail?.profile_pic_url
                      ? {
                          uri: profileList.get_selected_member_detail
                            .profile_pic_url,
                        } // Dynamic image
                      : require('../../assets/image/profile.jpg') // Default image
                  }
                  style={{
                    width: 140,
                    height: 140,
                    borderRadius: 110,
                    justifyContent: 'center',
                    alignItems: 'center',
                    alignSelf: 'center',
                  }}
                />
              )}
              {!edit && (
                <TouchableOpacity
                  onPress={() => {
                    setActive(true);
                    setEdit(true);
                    toggleEditModal();
                  }}
                  style={{
                    width: 30,
                    height: 30,
                    borderRadius: 100,
                    bottom: 20,
                    right: 5,
                    position: 'absolute',
                    justifyContent: 'center',
                    alignContent: 'center',
                    alignItems: 'center',
                    alignSelf: 'center',
                  }}
                >
                  <Image
                    style={{
                      width: 30,
                      height: 30,
                    }}
                    source={require('../../assets/image/Group8185.png')}
                  />
                </TouchableOpacity>
              )}
            </ImageBackground>
            <View style={{ width: '100%' }}>
              <View
                style={{
                  width: '100%',
                  flexDirection: 'row',
                  alignItems: 'center',
                  alignContent: 'center',
                  alignSelf: 'center',
                  justifyContent: 'center',
                }}
              >
                <Text
                  style={{
                    alignSelf: 'center',
                    padding: 5,
                    color: '#FFF',
                    fontWeight: 'bold',
                    fontSize: 20,
                    letterSpacing: 1,
                  }}
                  numberOfLines={1}
                >
                  {profileList?.name}&nbsp;
                </Text>
              </View>
            </View>
          </ImageBackground>
        </ScrollView>
      </View>
    </>
  );
};
const styles = StyleSheet.create({
  container: {
    backgroundColor: COLORS.primaryBackground,
    flex: 1,
  },
  body: {
    height: '100%',
    backgroundColor: '#FFF',
    borderTopLeftRadius: 40,
    borderTopRightRadius: 40,
  },
  profile: {
    width: 25,
    height: 30,
  },
  title: {
    color: '#FFF',
    fontSize: 28,
    fontWeight: 'bold',
    // marginBottom: 10,
  },
  header: {
    height: '10%',
    paddingHorizontal: 10,
  },
  layout: {
    backgroundColor: '#FFF',
    height: '70%',
    marginTop: '35%',
    borderTopLeftRadius: 50,
    borderTopRightRadius: 50,
  },
});
export default Profile;
