import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Dimensions,
  ScrollView,
  ImageBackground,
  Pressable,
} from 'react-native';
import RenderHtml from 'react-native-render-html';
import FastImage from 'react-native-fast-image';
import ImageModal from '../../components/modalComponent/imageMoadl';
import COLORS from '../../constants/color';
import { AppStackScreenProps } from '../../navigation/navigationType';

const WIDTH = Dimensions.get('window').width;
const HEIGHT = Dimensions.get('window').height;

const DetailPage: React.FC<AppStackScreenProps<'DetailsPage'>> = ({
  route,
}) => {
  const [imgActive, setImgActive] = useState(0);
  const imageArr = route.params.data.get_project_images;
  const [modalVisible, setModalVisible] = useState(false);

  const handleImagePress = () => {
    setModalVisible(true);
  };

  interface NativeEvent {
    contentOffset: {
      x: number;
    };
    layoutMeasurement: {
      width: number;
    };
  }

  const onChange = (nativeEvent: NativeEvent): void => {
    if (nativeEvent) {
      const slide = Math.ceil(
        nativeEvent.contentOffset.x / nativeEvent.layoutMeasurement.width,
      );
      if (slide != imgActive) {
        setImgActive(slide);
      }
    }
  };

  const source = {
    html: route.params.data.description,
  };

  const tagsStyles = {
    body: {
      fontSize: 14,
      color: '#777',
      marginTop: 5,
    },
    p: {
      fontSize: 14,
      color: '#777',
      marginTop: 5,
    },
  };

  const defaultTextProps = {
    style: {
      fontSize: 16,
      color: '#777',
    },
  };

  return (
    <>
      <ScrollView style={styles.container}>
        <View>
          <View style={styles.wrap}>
            <ScrollView
              onScroll={({ nativeEvent }) => {
                onChange(nativeEvent);
              }}
              showsHorizontalScrollIndicator={false}
              pagingEnabled
              horizontal
              style={[styles.wrap]}
            >
              {imageArr.map((e: typeof imageArr[0], index: number) => (
                <Pressable key={e.id} onPress={handleImagePress}>
                  {/* Placeholder with a blurred background */}
                  <ImageBackground
                    source={require('../../assets/image/General-group-DP.jpg')}
                    style={[styles.wrap, { height: HEIGHT - 565 }]}
                    blurRadius={5}
                    resizeMode="cover"
                  >
                    <FastImage
                      style={styles.wrap}
                      source={{
                        uri: e.image_url,
                        priority: FastImage.priority.normal,
                      }}
                      resizeMode={FastImage.resizeMode.cover}
                    />
                  </ImageBackground>
                </Pressable>
              ))}
            </ScrollView>
            {imageArr.length > 1 && (
              <View style={styles.wrapDot}>
                {imageArr.map((e: typeof imageArr[0], index: number) => (
                  <View
                    key={e.id}
                    style={imgActive === index ? styles.dotActive : styles.dot}
                  />
                ))}
              </View>
            )}
          </View>
          <View style={styles.contentContainer}>
            <Text style={styles.title}>{route.params.data.title}</Text>

            <RenderHtml
              contentWidth={WIDTH}
              source={source}
              tagsStyles={tagsStyles}
              defaultTextProps={defaultTextProps}
            />
          </View>
        </View>
      </ScrollView>
      <ImageModal
        modalVisible={modalVisible}
        setModalVisible={setModalVisible}
        imageArr={imageArr.map((item: typeof imageArr[0]) => item.image_url)}
      />
    </>
  );
};

const styles = StyleSheet.create({
  wrap: {
    width: WIDTH,
    height: HEIGHT * 0.3,
  },
  wrapDot: {
    position: 'absolute',
    bottom: 30,
    alignSelf: 'center',
    flexDirection: 'row',
  },
  dotActive: {
    width: 10,
    height: 10,
    backgroundColor: COLORS.primaryBackground,
    marginHorizontal: 10,
  },
  dot: {
    width: 8,
    height: 8,
    backgroundColor: '#d3d3d3',
    marginHorizontal: 6,
  },
  container: {
    flex: 1,
    backgroundColor: COLORS.cardBackground,
  },
  contentContainer: {
    padding: 20,
    backgroundColor: '#fff',
    borderTopLeftRadius: 40,
    borderTopRightRadius: 40,
    marginTop: -30,
    borderColor: '#000',
    borderTopWidth: 1,
  },
  image: {
    flex: 1,
    justifyContent: 'flex-start',
    width: '100%',
    height: 250,
  },
  backButton: {
    position: 'absolute',
    top: 23,
    left: 25,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  backIcon: {
    height: 30,
    width: 30,
    tintColor: '#fff',
    opacity: 0.5,
  },
  notificationButton: {
    position: 'absolute',
    top: 23,
    right: 20,
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  header: {
    position: 'absolute',
    top: 40,
    left: 20,
    right: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  headerTitle: {
    color: 'white',
    fontSize: 20,
    fontWeight: 'bold',
  },
  shareButton: {
    backgroundColor: 'rgba(0, 0, 0, 0.6)',
    borderRadius: 5,
    padding: 5,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 10,
    color: '#000',
  },
  subtitle: {
    fontSize: 16,
    color: '#777',
    marginBottom: 10,
  },
  content: {
    fontSize: 14,
    color: '#333',
  },
  modalBackground: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.9)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalScroll: {
    flex: 1,
  },
  fullscreenImage: {
    width: WIDTH,
    height: HEIGHT,
    resizeMode: 'contain',
  },
  closeButton: {
    position: 'absolute',
    bottom: 50,
    alignSelf: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
    padding: 10,
    borderRadius: 5,
  },
  closeButtonText: {
    color: 'white',
    fontSize: 16,
  },
  loader: {
    position: 'absolute',
    top: '50%',
    left: '50%',
    transform: [{ translateX: -10 }, { translateY: -10 }],
  },
});

export default DetailPage;
