import React, { useEffect, useState } from 'react';
import {
  Dimensions,
  StyleSheet,
  ImageBackground,
  Image,
  TouchableOpacity,
  Animated,
} from 'react-native';
import * as Animatable from 'react-native-animatable';
import { AuthStackScreenProps } from '../../navigation/navigationType';

const Splash :React.FC<AuthStackScreenProps<'Splace'>> = props => {
  const { navigation } = props;

  // State and animated values
  const [fadeAnimation] = useState(new Animated.Value(0));
  const [swipeAnimValue] = useState(new Animated.Value(0));

  useEffect(() => {
    // Fade-in animation on component mount
    Animated.timing(fadeAnimation, {
      toValue: 1,
      duration: 200, // Adjust duration as needed
      useNativeDriver: true,
    }).start();

    // Cleanup function (if needed)
    return () => {};
  }, []);

  // Function to handle swipe - up animation
  const handleSwipeAnimation = () => {
    // Trigger the animation
    Animated.timing(swipeAnimValue, {
      toValue: 1,
      duration: 1000, // Adjust duration as needed
      useNativeDriver: true,
    }).start(() => {
      // Navigate to Dashboard screen after animation completes
      navigation.navigate('OTPView');
    });
  };

  return (
    <Animatable.View animation="fadeIn" style={[styles.container]}>
      <Animated.View
        style={[
          styles.container,
          {
            transform: [
              {
                translateY: swipeAnimValue.interpolate({
                  inputRange: [0, 1],
                  outputRange: [0, -Dimensions.get('window').height], // Adjust distance to swipe up
                }),
              },
            ],
          },
        ]}
      >
        <ImageBackground
          source={require('../../assets/image/splace-screen.png')}
          style={styles.image}
        >
          {/* Your existing content */}
          <Animatable.View animation="slideInUp" style={styles.box} />
          <Animatable.View animation="slideInUp" style={styles.box1} />
          {/* <Animatable.View animation="slideInUp" style={styles.box2} />
                    <Animatable.View animation="slideInUp" style={styles.box3} /> */}
          <Animatable.Image
            animation="slideInUp"
            style={styles.tinyLogo}
            source={require('../../assets/image/ThemePNG.png')}
          />
          {/* <Animatable.Text animation="slideInUp" style={styles.title}>
            Rotaract Club Of Gandhidham
          </Animatable.Text> */}

          {/* Button for triggering swipe animation */}
          <TouchableOpacity
            onPress={handleSwipeAnimation}
            style={styles.button}
          >
            <Image
              style={styles.nextPage}
              source={require('../../assets/image/btn-circle.png')}
            />
          </TouchableOpacity>
        </ImageBackground>
      </Animated.View>
    </Animatable.View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    height: '100%',
    width: '100%',
    // justifyContent: 'flex-end', // Align content at the bottom initially
  },
  image: {
    flex: 1,
    justifyContent: 'center',
  },
  tinyLogo: {
    width: 350,
    alignSelf: 'center',
    height: 350,
    marginBottom: 20,
  },
  title: {
    textAlign: 'center',
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 25,
    // marginTop: 22,
    width: '50%',
    alignSelf: 'center',
    height: 80,
    position: 'absolute',
    bottom: 150,
  },
  button: {
    alignSelf: 'center',
    position: 'absolute',
    bottom: 20, // Adjust button position as needed
  },
  nextPage: {
    width: 65,
    height: 65,
  },
  box: {
    //backgroundColor: '#FFFFFF20',
    width: 250,
    height: 250,
    borderRadius: 500,
    position: 'absolute',
    alignSelf: 'center',
  },
  box1: {
    //backgroundColor: '#FFFFFF30',
    width: 200,
    height: 200,
    borderRadius: 500,
    position: 'absolute',
    alignSelf: 'center',
  },
  box2: {
    //backgroundColor: '#FFFFFF40',
    width: 200,
    height: 200,
    borderRadius: 500,
    position: 'absolute',
    alignSelf: 'center',
  },
  box3: {
    //backgroundColor: '#FFFFFF40',
    width: 150,
    height: 150,
    borderRadius: 500,
    position: 'absolute',
    alignSelf: 'center',
  },
});

export default Splash;
