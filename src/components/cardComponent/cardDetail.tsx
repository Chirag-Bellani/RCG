import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  Pressable,
  Dimensions,
  ImageBackground,
} from 'react-native';
import FastImage from 'react-native-fast-image';
import RenderHtml from 'react-native-render-html';

const WIDTH = Dimensions.get('window').width;

type CardDetailProps = {
  onPress: () => void;
  date: string;
  catagory: string;
  title: string;
  description: string;
  imageurl: string;
};
const CardDetail: React.FC<CardDetailProps> = ({
  onPress,
  date,
  catagory,
  title,
  description,
  imageurl,
}) => {
  const getDescriptionSnippet = (description: string) => {
    if (!description) {
      return '';
    }

    const words = description.split(' ');
    const snippet = words.slice(0, 20).join(' ');

    return words.length > 20 ? `${snippet}...` : snippet;
  };

  const source = {
    html: `${getDescriptionSnippet(description)}`,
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
      fontSize: 14,
      color: '#777',
    },
  };

  return (
    <Pressable onPress={onPress}>
      <View style={styles.card}>
        <View style={styles.catagoryContainer}>
          <Text style={styles.dateText}>{catagory}</Text>
        </View>
        <View style={styles.dateContainer}>
          <Text style={styles.dateText}>{date}</Text>
        </View>
        <ImageBackground
          source={require('../../assets/image/General-group-DP.jpg')}
          style={styles.image}
          blurRadius={5}
          resizeMode='cover'>
          <FastImage
            style={styles.image}
            source={{
              uri: imageurl,
              priority: FastImage.priority.normal,
            }}
            resizeMode={FastImage.resizeMode.cover}
          />
        </ImageBackground>
        <View style={styles.textContainer}>
          <Text style={styles.title}>{title}</Text>
          <RenderHtml
            contentWidth={WIDTH}
            source={source}
            tagsStyles={tagsStyles}
            defaultTextProps={defaultTextProps}
          />
        </View>
      </View>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#F8F8F8',
    borderRadius: 10,
    margin: 10,
    overflow: 'hidden',
  },
  dateContainer: {
    position: 'absolute',
    top: 10,
    right: 10,
    backgroundColor: '#FFD700',
    borderRadius: 5,
    paddingHorizontal: 8,
    paddingVertical: 4,
    zIndex: 1,
  },
  catagoryContainer: {
    position: 'absolute',
    top: 10,
    left: 10,
    backgroundColor: '#A6E4F0',
    borderRadius: 5,
    paddingHorizontal: 8,
    paddingVertical: 4,
    zIndex: 1,
  },
  dateText: {
    color: '#000',
    fontSize: 12,
  },
  image: {
    width: '100%',
    height: 200,
  },
  textContainer: {
    padding: 10,
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#000',
  },
  description: {
    fontSize: 14,
    color: '#777',
    marginTop: 5,
  },
});

export default CardDetail;
