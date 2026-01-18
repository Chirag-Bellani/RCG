import React from 'react';
import {
  View,
  Text,
  Image,
  StyleSheet,
  Pressable,
  Dimensions,
} from 'react-native';
import RenderHtml from 'react-native-render-html';
import LinearGradient from 'react-native-linear-gradient';
import Icon from 'react-native-vector-icons/MaterialIcons';
import COLORS from '../../constants/color';

const WIDTH = Dimensions.get('window').width;

type ExchangeCardProps = {
  onPress: () => void;
  date: string;
  title: string;
  description: string;
  imageurl: string; 
  discrict: string;
  catagory: string;
  State: string;
  lastapplydate: string;
};

const ExchangeCard = ({
  onPress,
  date,
  title,
  discrict,
  description,
  imageurl,
  catagory,
  State,
  lastapplydate,
}: ExchangeCardProps) => {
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
    <Pressable onPress={onPress} style={styles.pressable}>
      <View style={styles.card}>
        <LinearGradient colors={['#FFA07A', '#FF6347']} style={styles.gradient}>
          <View style={styles.dateContainer}>
            <Text style={styles.dateText}>{lastapplydate}</Text>
          </View>
          <View style={styles.catagoryContainer}>
            <Text style={styles.dateText}>{catagory}</Text>
          </View>
          <Image source={{uri: imageurl}} style={styles.image} />
          <View style={styles.overlay}>
            <Text style={styles.title}>{title}</Text>
          </View>
        </LinearGradient>
        <View style={styles.detailRow}>
          <Icon
            name="calendar-today"
            size={20}
            color={COLORS.primaryBackground}
          />
          <Text style={styles.detailText}>{date}</Text>
        </View>
        <View style={styles.detailRow}>
          <Icon name="location-on" size={20} color={COLORS.primaryBackground} />
          <Text style={styles.detailText}>{State}</Text>
        </View>
        <View style={styles.textContainer}>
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
  pressable: {
    marginBottom: 20,
  },
  card: {
    backgroundColor: '#F8F8F8',
    borderRadius: 15,
    overflow: 'hidden',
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
  detailRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 8,
    paddingVertical: 4,
  },
  detailText: {
    marginLeft: 5,
    marginRight: 15,
    color: '#333',
  },
  gradient: {
    borderRadius: 0,
    marginBottom: 10,
  },
  categoryContainer: {
    position: 'absolute',
    top: 10,
    left: 10,
    backgroundColor: 'rgba(0,0,0,0.5)',
    borderRadius: 5,
    paddingHorizontal: 8,
    paddingVertical: 4,
    zIndex: 1,
  },
  categoryText: {
    color: '#FFF',
    fontSize: 12,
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
  dateText: {
    color: '#000',
    fontSize: 12,
  },
  image: {
    width: '100%',
    height: 200,
    borderTopLeftRadius: 15,
    borderTopRightRadius: 15,
  },
  overlay: {
    position: 'absolute',
    bottom: 0,
    width: '100%',
    backgroundColor: 'rgba(0,0,0,0.5)',
    padding: 10,
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#FFF',
  },
  textContainer: {
    padding: 15,
  },
  description: {
    fontSize: 14,
    color: '#777',
    marginTop: 5,
  },
});

export default ExchangeCard;
