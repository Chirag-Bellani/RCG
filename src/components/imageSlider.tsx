import React, { useState } from 'react';
import { View, StyleSheet, Dimensions } from 'react-native';
import SwiperFlatList from 'react-native-swiper-flatlist';
import FastImage from 'react-native-fast-image';
import COLORS from '../constants/color';

const { width: viewportWidth } = Dimensions.get('window');

type ImageSliderProps = {
  imageList: { id: string | number; image: string }[];
};
const ImageSlider: React.FC<ImageSliderProps> = ({ imageList }) => {
  const [loadingStates, setLoadingStates] = useState(
    Array(imageList.length).fill(true),
  );

  const handleLoadEnd = (index: number) => {
    const updatedStates = [...loadingStates];
    updatedStates[index] = false;
    setLoadingStates(updatedStates);
  };
  return (
    <View style={styles.container}>
      <SwiperFlatList
        disableGesture={true}
        autoplay
        autoplayDelay={2}
        autoplayLoop
        showPagination
        paginationStyle={styles.paginationStyle}
        paginationStyleItem={styles.dot}
        paginationStyleItemActive={styles.activeDot}
      >
        {imageList.map((image, index) => (
          <View key={image.id} style={styles.slide}>
            {loadingStates[index] && (
              <FastImage
                style={styles.image}
                source={require('../assets/image/General-group-DP.jpg')}
                resizeMode={FastImage.resizeMode.cover}
              />
            )}
            <FastImage
              style={styles.image}
              source={{
                uri: image.image,
              }}
              resizeMode={FastImage.resizeMode.cover}
              onLoadEnd={() => handleLoadEnd(index)}
            />
          </View>
        ))}
      </SwiperFlatList>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },

  slide: {
    justifyContent: 'center',
    alignItems: 'center',
    width: viewportWidth,
    height: 200, // Adjust height if needed
    padding: 10,
  },
  image: {
    marginRight: '10%',
    width: '90%',
    height: '100%',
    borderRadius: 10,
  },
  dot: {
    backgroundColor: '#ccc',
    width: 9,
    height: 9,
    borderRadius: 5,
    marginHorizontal: 7,
  },
  activeDot: {
    backgroundColor: COLORS.primaryBackground,
    width: 17,
    height: 8,
    borderRadius: 4,
    margin: 3,
  },
  paginationStyle: {
    position: 'absolute',
    bottom: -20,
    left: 0,
    right: 0,
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default ImageSlider;
