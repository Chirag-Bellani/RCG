import { StyleSheet, useColorScheme } from 'react-native';

const DatePickerComponentStyle = () => {
  const colorScheme = useColorScheme();
  const isDarkMode = colorScheme === 'dark';
  return StyleSheet.create({
    container: {
      marginBottom: 16,
    },
    labelLight: {
      fontSize: 15,
      color: '#000',
      marginLeft: 20,
    },
    labelDark: {
      fontSize: 15,
      color: '#fff',
      marginLeft: 20,
    },
    inputWrapper: {
      flexDirection: 'row',
      alignItems: 'center',
      borderWidth: 1,
      borderColor: '#C6C6C6',
      borderRadius: 8,
      backgroundColor: '#F6F8FA',
      height: 50,
      width: '90%',
      paddingHorizontal: 10,
      marginHorizontal: 20,
    },
    textInput: {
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
    errorText: {
      fontSize: 12,
      color: 'red',
      marginTop: 4,
    },
    modalBackground: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
      backgroundColor: 'rgba(0, 0, 0, 0.5)',
    },
    modalContainer: {
      backgroundColor: '#fff',
      borderRadius: 10,
      padding: 20,
      width: '90%',
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.2,
      shadowRadius: 4,
      elevation: 5,
    },
    iosActions: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      marginTop: 10,
    },
    iosButton: {
      paddingVertical: 10,
      paddingHorizontal: 15,
      borderRadius: 10,
    },
    datePickerBackgroundColor: {
      backgroundColor: isDarkMode ? '#232323' : '#ffffff',
    },
    iosButtonText: {
      color: '#007aff',
      fontSize: 16,
    },
  });
};

export default DatePickerComponentStyle;
