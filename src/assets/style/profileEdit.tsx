import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({
  input: {
    height: 45,
    borderRadius: 8,
    borderWidth: 1,
    padding: 10,
    marginVertical: 10,
    paddingHorizontal: 20,
    backgroundColor: '#f2f2f2',
    borderColor: '#00000000',
    color: '#000',
  },
  SelectInput: {
    height: 65,
    borderRadius: 15,
    borderWidth: 1,
    padding: 10,
    marginVertical: 5,
    paddingHorizontal: 20,
    backgroundColor: '#f2f2f2',
    borderColor: '#00000000',
    color: '#C0c0c0',
  },
  dropdownLabel: {
    color: 'grey',
    fontSize: 14,
    marginBottom: 5,
    marginLeft: 5,
  },
  icon: {
    marginRight: 5,
  },
  label: {
    position: 'absolute',
    backgroundColor: 'white',
    left: 22,
    top: 8,
    zIndex: 999,
    paddingHorizontal: 8,
    fontSize: 14,
  },
  placeholderStyle: {
    fontSize: 16,
    color: '#c0c0c0',
  },
  selectedTextStyle: {
    fontSize: 16,
    color: '#c0c0c0',
  },
  iconStyle: {
    width: 20,
    height: 20,
  },
  inputSearchStyle: {
    height: 40,
    fontSize: 16,
  },
  logoButton: {
    position: 'absolute',
    bottom: 10,
    right: 10,
  },
  logoButtonText: {
    color: '#FFF',
    fontWeight: 'bold',
  },
  logo: {
    width: 100,
    height: 100,
    borderRadius: 50,
    alignSelf: 'center',
    marginVertical: 10,
  },
});
export default styles;
