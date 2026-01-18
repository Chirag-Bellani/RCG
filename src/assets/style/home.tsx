import { Dimensions, StyleSheet } from 'react-native';
import COLORS from '../../constants/color';

const WIDTH = Dimensions.get('window').width;
const HEIGHT = Dimensions.get('window').height;

const styles = StyleSheet.create({
  wrap: {
    width: WIDTH,
    height: HEIGHT * 0.25,
  },
  wrapDot: {
    position: 'absolute',
    bottom: 10,
    alignSelf: 'center',
    flexDirection: 'row',
  },
  dotActive: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: '#253bfa',
    marginHorizontal: 10,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 5,
    backgroundColor: '#d3d3d3',
    marginHorizontal: 6,
  },
  margin: {
    marginTop: '3%',
  },
  container: {
    backgroundColor: COLORS.primaryBackground,
    flex: 1,
  },
  box: {
    backgroundColor: '#F5F5F5',
    width: '31%',
    height: 100,
    borderRadius: 10,
    borderBottomWidth: 2,
    marginVertical: '2%',
    padding: 13,
    borderBottomColor: COLORS.primaryBackground,
  },
  Images: {
    alignSelf: 'center',
    marginRight: 10,
  },
  boxTitle: {
    color: '#000',
    fontSize: 14,
    alignSelf: 'center',
    marginTop: 13,
    fontWeight: 'bold',
  },
  backBtn: {
    width: 35,
    height: 41,
    marginTop: 10,
    alignItems: 'center',
    alignContent: 'center',
    alignSelf: 'center',
  },
  layout: {
    backgroundColor: '#FFF',
    flex: 1,
    borderTopLeftRadius: 40,
    borderTopRightRadius: 40,
    padding: 20,
  },
});

export default styles;
