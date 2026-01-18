import React from 'react';
import {
  View,
  Text,
  TextInput,
  Pressable,
  Platform,
  Modal,
  TouchableOpacity,
  useColorScheme,
} from 'react-native';
import RNDateTimePicker from '@react-native-community/datetimepicker';
import DatePickerComponentStyle from '../../assets/style/datePickerComponent';

type DatePickerComponentProps = {
  label?: string;
  showPicker: boolean;
  date: Date;
  onDateChange: (event: any, selectedDate: Date | undefined) => void;
  togglePicker: () => void;
  displayValue: string;
  error?: boolean;
  containerStyle?: object;
  labelStyle?: object;
  inputStyle?: object;
  errorStyle?: object;
  placeholder?: string;
  editable?: boolean;
  color?: string;
  placeholderTextColor?: string;
  errorMessage?: string;
  onCancel: () => void;
  onConfirm: () => void;
};
const DatePickerComponent: React.FC<DatePickerComponentProps> = ({
  label,
  showPicker,
  date,
  onDateChange,
  togglePicker,
  displayValue,
  error,
  containerStyle,
  labelStyle,
  inputStyle,
  errorStyle,
  placeholder,
  editable = false,
  color = '#000000',
  placeholderTextColor = '#C0C0C0',
  errorMessage,
  onCancel,
  onConfirm,
}) => {
  const colorScheme = useColorScheme();
  const isDarkMode = colorScheme === 'dark';
  const styles = DatePickerComponentStyle();
  return (
    <View style={[styles.container, containerStyle]}>
      {label && (
        <Text
          style={[
            isDarkMode ? styles.labelDark : styles.labelLight,
            labelStyle,
          ]}>
          {label}
        </Text>
      )}

      {!showPicker && (
        <Pressable onPress={togglePicker}>
          <TextInput
            placeholder={placeholder}
            placeholderTextColor={placeholderTextColor}
            value={displayValue}
            style={[styles.textInput, inputStyle]}
            editable={editable} // Prevent manual editing
            onPressIn={togglePicker}
          />
        </Pressable>
      )}

      {Platform.OS === 'ios' && showPicker && (
        <Modal
          transparent={true}
          animationType="slide"
          visible={showPicker}
          onRequestClose={onCancel}>
          <View style={styles.modalBackground}>
            <View style={styles.modalContainer}>
              <RNDateTimePicker
                mode="date"
                display="inline"
                value={date}
                onChange={onDateChange}
                style={styles.datePickerBackgroundColor}
              />
              <View style={styles.iosActions}>
                <TouchableOpacity style={styles.iosButton} onPress={onCancel}>
                  <Text style={styles.iosButtonText}>Cancel</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={styles.iosButton}
                  onPress={() => {
                    // Call onDateChange explicitly with current date if no change
                    onDateChange(null, date);
                    onConfirm();
                    togglePicker(); // Close picker
                  }}>
                  <Text style={styles.iosButtonText}>Confirm</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </Modal>
      )}

      {Platform.OS !== 'ios' && showPicker && (
        <RNDateTimePicker
          mode="date"
          display="spinner"
          value={date}
          onChange={onDateChange}
          style={{ backgroundColor: '#fff', flex: 1 }}
        />
      )}

      {error && (
        <Text style={[styles.errorText, errorStyle]}>{errorMessage}</Text>
      )}
    </View>
  );
};

export default DatePickerComponent;
