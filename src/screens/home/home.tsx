// Home.js
import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  ScrollView,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import ImageSlider from '../../components/imageSlider'; // Adjust the path accordingly
import UserNameModal from './nameModal';
import { getBannerList } from '../../services';
import COLORS from '../../constants/color';
import { BottomTabScreenProps } from '../../navigation/navigationType';

const Home: React.FC<BottomTabScreenProps<'Home'>> = props => {
  const { navigation } = props;
  const [sliderImage, setSliderImage] = useState([]);
  const [memberType, setMemberType] = useState('');
  const [isUserNameModalVisible, setIsUserNameModalVisible] = useState(false);

  const handleBannerData = async () => {
    const projectList = await getBannerList();
    setSliderImage(projectList);
  };

  const userDetail = async () => {
    console.log('Fetching user data...');
    try {
      console.log('Fetching user data...');

      const userToken = await AsyncStorage.getItem('authToken');
      const userInfoString = await AsyncStorage.getItem('userInfo');

      if (userToken && userInfoString) {
        const userInfo = JSON.parse(userInfoString);
        const memberType = userInfo.member_type;
        setMemberType(memberType);

        if (userInfo.user === 'New') {
          toggleUserNameModal();
        }
      } else {
        console.log('No user data found.');
      }
    } catch (error) {
      console.error('Error retrieving user data:', error);
    }
  };

  const toggleUserNameModal = () => {
    setIsUserNameModalVisible(!isUserNameModalVisible);
  };

  useEffect(() => {
    handleBannerData();
    userDetail();
  }, []);

  return (
    <View style={styles.container}>
      <View style={styles.layout}>
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ paddingBottom: 70 }}
        >
          <ImageSlider imageList={sliderImage} />
          <View style={{ height: '75%', overflow: 'scroll' }}>
            <View
              style={{
                flexDirection: 'row',
                flexWrap: 'wrap',
                paddingTop: 13,
              }}
            >
              <TouchableOpacity
                style={styles.box}
                onPress={() => {
                  navigation.navigate('ProjectList', 'ProjectList');
                }}
              >
                <View>
                  <Image
                    style={[styles.backBtn, { width: 50 }]}
                    source={require('../../assets/image/icons/Projects.png')}
                  />
                  <Text style={styles.boxTitle}>Project</Text>
                </View>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.box}
                onPress={() => {
                  navigation.navigate('Members', 'Members');
                }}
              >
                <View>
                  <Image
                    style={[styles.backBtn, { width: 50 }]}
                    source={require('../../assets/image/icons/Members.png')}
                  />
                  <Text style={styles.boxTitle}>Member</Text>
                </View>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.box}
                onPress={() => {
                  navigation.navigate('BODList', 'BODList');
                }}
              >
                <View>
                  <Image
                    style={[styles.backBtn, { width: 50 }]}
                    source={require('../../assets/image/icons/BOD.png')}
                  />
                  <Text style={styles.boxTitle}>BOD</Text>
                </View>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.box}
                onPress={() => {
                  navigation.navigate('JobListHome');
                }}
              >
                <View>
                  <Image
                    style={[styles.backBtn, { width: 50 }]}
                    source={require('../../assets/image/icons/Jobs.png')}
                  />
                  <Text style={styles.boxTitle}>Jobs</Text>
                </View>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.box}
                onPress={() => {
                  navigation.navigate('Business', 'Business');
                }}
              >
                <View>
                  <Image
                    style={[styles.backBtn, { width: 50 }]}
                    source={require('../../assets/image/icons/Business.png')}
                  />
                  <Text style={styles.boxTitle}>Business</Text>
                </View>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.box}
                onPress={() => {
                  navigation.navigate('EventList', 'EventList');
                }}
              >
                <View>
                  <Image
                    style={[styles.backBtn, { width: 50 }]}
                    source={require('../../assets/image/icons/Events.png')}
                  />
                  <Text style={styles.boxTitle}>Events</Text>
                </View>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.box}
                onPress={() => {
                  navigation.navigate('AchivementList', 'AchivementList');
                }}
              >
                <View>
                  <Image
                    style={[styles.backBtn, { width: 40 }]}
                    source={require('../../assets/image/icons/Achievements.png')}
                  />
                  <Text style={styles.boxTitle}>Awards</Text>
                </View>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.box}
                onPress={() => {
                  navigation.navigate('BloodList', 'BloodList');
                }}
              >
                <View>
                  <Image
                    style={[styles.backBtn, { width: 40 }]}
                    source={require('../../assets/image/icons/Blood.png')}
                  />
                  <Text style={[styles.boxTitle]}>Blood Help</Text>
                </View>
              </TouchableOpacity>
              {memberType !== 'GENERAL' && (
                <TouchableOpacity
                  style={styles.box}
                  onPress={() => {
                    navigation.navigate('MeetingHome');
                  }}
                >
                  <View>
                    <Image
                      style={[styles.backBtn, { width: 45 }]}
                      source={require('../../assets/image/icons/Meeting.png')}
                    />
                    <Text style={[styles.boxTitle]}>Meeting</Text>
                  </View>
                </TouchableOpacity>
              )}
              {memberType !== 'GENERAL' && (
                <TouchableOpacity
                  style={styles.box}
                  onPress={() => {
                    navigation.navigate('ExchangeList', 'ExchangeList');
                  }}
                >
                  <View>
                    <Image
                      style={[styles.backBtn, { width: 45 }]}
                      source={require('../../assets/image/icons/exchange.png')}
                    />
                    <Text style={[styles.boxTitle]}>R.I.D.E</Text>
                  </View>
                </TouchableOpacity>
              )}
            </View>
          </View>
        </ScrollView>
      </View>
      <UserNameModal
        isModalVisible={isUserNameModalVisible}
        toggleModal={toggleUserNameModal}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: COLORS.primaryBackground,
    flex: 1,
    marginBottom: '10%',
    borderBottomColor: COLORS.primaryBackground,
  },
  layout: {
    backgroundColor: '#fff',
    flex: 1,

    borderTopLeftRadius: 40,
    borderTopRightRadius: 40,
    padding: 20,
  },
  box: {
    backgroundColor: COLORS.secondaryBackground,
    width: '31%',
    height: 100,
    borderRadius: 10,
    borderBottomWidth: 2,
    marginVertical: '2%',
    marginHorizontal: '1%',
    padding: 13,
    borderBottomColor: COLORS.primaryBackground,
  },
  boxTitle: {
    color: COLORS.primaryTextColor,
    fontSize: 14,
    fontWeight: 'bold',
    marginTop: 6,
    alignSelf: 'center',
  },
  backBtn: {
    height: 40,
    resizeMode: 'contain',
    alignSelf: 'center',
  },
});

export default Home;
