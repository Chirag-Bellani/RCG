import React, { useState, useEffect, useContext, useRef } from 'react';
import {
  View,
  StyleSheet,
  ImageBackground,
  Image,
  TouchableOpacity,
  Text,
  TextInput,
  ScrollView,
  ToastAndroid,
  Platform,
  KeyboardAvoidingView,
  Animated,
  Keyboard,
} from 'react-native';
import OTPTextInput from 'react-native-otp-textinput';
import { AuthContext } from '../../context/authContext';
import * as Animatable from 'react-native-animatable';
import { showMessage } from 'react-native-flash-message';
import VersionCheck from 'react-native-version-check';
import { apiPost } from '../../services/env/apiUtility';
import COLORS from '../../constants/color';

type AuthContextType = {
  login: (mobileNumber: string) => void;
};


type OTPValue = {
  data: {
    otp: string;
  };
};

const OTPView = () => {
  const [mobileNumber, setMobileNumber] = useState('');
  const { login } = useContext(AuthContext  ) as AuthContextType;  
  const translateY = useRef(new Animated.Value(0)).current; // start at 0
  const logoScale = useRef(new Animated.Value(1)).current;
  const logoTranslateY = useRef(new Animated.Value(0)).current;
  const [sentOtp, setSentOtp] = useState<boolean | null>(null);
  const [otp, setOtp] = useState<string>('');
  const [getOtpValue, setGetOtpValue] = useState<OTPValue | null>(null);
  const [loading, setLoading] = useState(false);

  const sentMessage = async () => {
    setLoading(true);
    try {
      let formData = new FormData();

      formData.append('mobile_no', mobileNumber);
      formData.append('request_from', 'login');

      const response = await apiPost('send-otp-authenticate-user', formData);
      console.log('response', response);
      if (response.success) {
        setGetOtpValue({ data: { otp: response.data.verify_otp.toString() } });
        if (Platform.OS === 'android') {
          ToastAndroid.show(
            'OTP is sent to your Mobile Number',
            ToastAndroid.SHORT,
          );
        }
        setSentOtp(true);
      } else if (response.success === false) {
        showMessage({
          message: response.message,
          type: 'danger',
        });
      }
    } catch (error) {
      console.log('___________error________', error);
    } finally {
      setLoading(false);
    }
  };

  // Dummy function to simulate OTP check
  const showToast = (message: string, type = 'success') => {
    if (Platform.OS === 'android') {
      ToastAndroid.show(message, ToastAndroid.SHORT);
    } else {
      showMessage({
        message,
        description: '',
        type: type as 'success' | 'danger',
      });
    }
  };

  const otpCheck = async () => {
    if (!otp) {
      showToast('Fill OTP', 'danger');
      return;
    }

    if (otp === getOtpValue?.data.otp) {
      showToast('Your mobile number is verified!');
      setSentOtp(false);
      login(mobileNumber); // Navigate to the next screen
    } else {
      showToast('Invalid OTP, please check your code and try again', 'danger');
    }
  };
  useEffect(() => {
    if (getOtpValue) {
      console.log('OTP value updated:', getOtpValue.data.otp);
    }
  }, [getOtpValue]);

  useEffect(() => {
    const showSub = Keyboard.addListener(
      Platform.OS === 'ios' ? 'keyboardWillShow' : 'keyboardDidShow',
      e => {
        // Animate both input & logo
        Animated.parallel([
          Animated.timing(translateY, {
            toValue: -e.endCoordinates.height / 2, // move input up dynamically
            duration: 250,
            useNativeDriver: true,
          }),
          Animated.timing(logoTranslateY, {
            toValue: -70, // move logo slightly up
            duration: 250,
            useNativeDriver: true,
          }),
          Animated.timing(logoScale, {
            toValue: 0.6, // scale down to 70%
            duration: 250,
            useNativeDriver: true,
          }),
        ]).start();
      },
    );

    const hideSub = Keyboard.addListener(
      Platform.OS === 'ios' ? 'keyboardWillHide' : 'keyboardDidHide',
      () => {
        // Reset animations
        Animated.parallel([
          Animated.timing(translateY, {
            toValue: 0,
            duration: 250,
            useNativeDriver: true,
          }),
          Animated.timing(logoTranslateY, {
            toValue: 0,
            duration: 250,
            useNativeDriver: true,
          }),
          Animated.timing(logoScale, {
            toValue: 1,
            duration: 250,
            useNativeDriver: true,
          }),
        ]).start();
      },
    );

    return () => {
      showSub.remove();
      hideSub.remove();
    };
  }, [translateY, logoScale, logoTranslateY]);

  return (
    <View
      style={[
        styles.container,
        {
          flexDirection: 'column',
        },
      ]}
    >
      <View style={{ flex: 3 }}>
        <ImageBackground
          source={require('../../assets/image/splace-screenauth.png')}
          resizeMode="stretch"
          style={styles.image}
        >
          <View
            style={{
              width: '100%',
              height: 50,
              position: 'absolute',
              top: 0,
            }}
          ></View>
          <Animated.View
            style={[
              { position: 'relative', justifyContent: 'center', marginTop: 50 },
              {
                transform: [
                  { translateY: logoTranslateY },
                  { scale: logoScale },
                ],
              },
            ]}
          >
            <Animatable.Image
              animation="slideInUp"
              style={styles.tinyLogo}
              source={require('../../assets/image/splace-screenauth-logo.png')}
            />
          </Animated.View>
        </ImageBackground>
      </View>
      <Animated.View
        style={[styles.numberView, { transform: [{ translateY }] }]}
      >
        <ScrollView
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          <View style={styles.headTitle}>
            <Text style={styles.letsget}>
              {sentOtp ? `Verification code` : `Explore the world of ROTARACT`}
            </Text>
            {sentOtp ? (
              <Text style={[styles.goodtosee, { height: 44 }]}>
                We have sent a verification code to your mobile number
                <Text
                  style={{
                    color: COLORS.primaryBackground,
                    fontWeight: 'bold',
                  }}
                >{` ${mobileNumber}`}</Text>
              </Text>
            ) : (
              <Text style={styles.goodtosee}>Community for a cause</Text>
            )}
          </View>
          <View style={styles.inputView}>
            {!sentOtp && (
              <TextInput
                style={styles.input}
                onChangeText={e => {
                  setMobileNumber(e);
                }}
                value={mobileNumber}
                autoComplete="off"
                placeholderTextColor="#979797"
                placeholder="Mobile Number"
                keyboardType="numeric"
                maxLength={10}
              />
            )}
            {/*  */}
            {sentOtp && (
              <OTPTextInput
                handleTextChange={e => setOtp(e)}
                inputCount={4}
                defaultValue={otp}
                tintColor={COLORS.primaryBackground}
                offTintColor="#00000000"
                textInputStyle={{
                  backgroundColor: '#f2f2f2',
                  borderRadius: 10,
                  padding: 10,
                }}
              />
            )}
            {!sentOtp && (
              <Image
                style={styles.phoneIcon}
                source={require('../../assets/image/Icon-feather-phone.png')}
              />
            )}
          </View>
          <View
            style={{
              flex: 3,
              paddingHorizontal: 25,
              paddingTop: 20,
            }}
          >
            <TouchableOpacity
              style={[styles.submitButton, loading && styles.disabledButton]}
              onPress={() => {
                if (sentOtp) {
                  return otpCheck();
                } else if (mobileNumber) {
                  sentMessage();
                } else {
                  ToastAndroid.show(
                    'Fill your Mobile Number',
                    ToastAndroid.SHORT,
                  );
                }
              }}
              disabled={loading}
            >
              {loading ? (
                <Text style={styles.submitText}>Please Wait...</Text>
              ) : (
                <Text style={styles.submitText}>
                  {!sentOtp ? 'SEND OTP' : 'VERIFY'}
                </Text>
              )}
            </TouchableOpacity>
            {sentOtp && (
              <View style={{ marginTop: -10 }}>
                <Text
                  style={{
                    textAlign: 'center',
                    marginTop: 15,
                    color: '#000',
                  }}
                >
                  Didn't Received Code?
                  <Text
                    onPress={() => {
                      if (sentOtp) {
                        ToastAndroid.show(
                          'Resend OTP is your Mobile Number',
                          ToastAndroid.SHORT,
                        );
                        sentMessage();
                      }
                    }}
                    style={{
                      color: COLORS.primaryBackground,
                      position: 'relative',
                    }}
                  >
                    {` `}Resend
                  </Text>
                </Text>
              </View>
            )}
          </View>
          <View style={styles.versionView}>
            <Text style={styles.versionLabel}>
              Version {VersionCheck.getCurrentVersion()}{' '}
            </Text>
          </View>
        </ScrollView>
      </Animated.View>
    </View>
  );
};

const styles = StyleSheet.create({
  submitText: {
    color: '#FFF',
    fontFamily: 'Roboto',
    fontWeight: 'bold',
    fontSize: 18,
  },
  submitButton: {
    padding: 18,
    alignItems: 'center',
    width: '100%',
    borderRadius: 14,
    height: 60,
    backgroundColor: COLORS.primaryBackground,
  },
  phoneIcon: {
    width: 20,
    height: 20,
    marginTop: -52,
    marginLeft: 30,
  },
  inputView: {
    flex: 2,
    paddingHorizontal: 15,
    paddingVertical: 20,
  },
  input: {
    color: '#000',
    height: 65,
    margin: 12,
    backgroundColor: '#F2F2F2',
    borderRadius: 14,
    padding: 10,
    paddingLeft: 50,
  },
  container: {
    flex: 1,
    backgroundColor: COLORS.primaryBackground,
  },
  goodtosee: {
    color: '#979797',
    fontFamily: 'Roboto',
    fontWeight: '400',
    fontSize: 18,
  },
  letsget: {
    color: '#101010',
    fontFamily: 'Roboto',
    fontWeight: '100',
    fontSize: 20,
  },
  headTitle: {
    flex: 1,
    padding: 10,
    // paddingTop: 40,
    paddingLeft: 35,
  },
  numberView: {
    flex: 3,
    backgroundColor: '#FFF',
    paddingVertical: 10,
    borderTopLeftRadius: 60,
    borderTopRightRadius: 60,
  },
  backBtn: {
    width: 15,
    height: 25,
    alignSelf: 'flex-start',
    alignContent: 'center',
    position: 'relative',
    marginLeft: 5,
    marginTop: -2,
  },
  Title: {
    alignSelf: 'center',
    alignContent: 'center',
    alignItems: 'center',
    textAlign: 'center',
    fontFamily: 'Roboto',
    fontWeight: 'bold',
    color: '#FFF',
    fontSize: 25,
    // marginTop: 22,
  },
  tinyLogo: {
    alignSelf: 'center',
    width: '100%',
    height: '100%',
    resizeMode: 'contain',
  },
  title: {
    width: '60%',
    alignSelf: 'center',
    height: '13%',
    position: 'absolute',
    bottom: 150,
  },
  nextPage: {
    width: 65,
    alignSelf: 'center',
    height: 65,
    position: 'absolute',
    bottom: 0,
  },
  box: {
    //backgroundColor: '#FFFFFF20',
    width: 220,
    height: 220,
    borderRadius: 500,
    position: 'absolute',
    alignSelf: 'center',
  },
  box1: {
    //backgroundColor: '#FFFFFF30',
    width: 160,
    height: 160,
    borderRadius: 500,
    position: 'absolute',
    alignSelf: 'center',
  },
  box2: {
    //backgroundColor: '#FFFFFF40',
    width: 100,
    height: 100,
    borderRadius: 500,
    position: 'absolute',
    alignSelf: 'center',
  },
  box3: {
    //backgroundColor: '#FFFFFF40',
    width: 50,
    height: 50,
    borderRadius: 500,
    position: 'absolute',
    alignSelf: 'center',
  },
  image: {
    flex: 1,
    justifyContent: 'center',
  },
  versionView: {
    width: '90%',
    paddingHorizontal: 10,
    marginBottom: 15,
    marginTop: '5%',
    alignItems: 'center',
  },
  versionLabel: {
    fontSize: 15,
    fontWeight: '400',
    lineHeight: 20,
    marginTop: 10,
    color: '#000',
  },
  disabledButton: {
    backgroundColor: '#C0C0C0',
  },
});
export default OTPView;
