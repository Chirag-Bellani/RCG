import React, { useEffect, useState } from 'react';
import {
  View,
  StyleSheet,
  Image,
  ImageBackground,
  TouchableOpacity,
  Text,
  ScrollView,
} from 'react-native';

import HOFModule from './hof';
import UserBusiness from './userBusiness';
import { fetchProfileDetail } from '../../services';
import COLORS from '../../constants/color';
import { AppStackScreenProps } from '../../navigation/navigationType';

const MemberProfile: React.FC<AppStackScreenProps<'MemberProfile'>> = ({
  route,
}) => {
  const [active, setActive] = useState(true);

  const [profileList, setProfileList] = useState([]);
  const [loading, setLoading] = useState(true);

  const handleProfileData = async () => {
    try {
      const profileList = await fetchProfileDetail(route.params?.userId);
      setProfileList(profileList);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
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
      ></View>

      <View style={[styles.layout]}>
        <View style={[styles.body, { zIndex: 999999 }]}>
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

          {active && <HOFModule HOF={HOF} />}

          {!active && (
            <UserBusiness
              profileType={'BOD/Member Profile'}
              userId={route.params.userId}
            />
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
    marginBottom: 10,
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
export default MemberProfile;
