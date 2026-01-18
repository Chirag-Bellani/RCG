// InputField.js
import React from 'react';
import { TextInput, View, Text, StyleSheet } from 'react-native';
import { Controller } from 'react-hook-form';
import styles from 'rn-range-slider/styles';

type InputFieldProps = {
  control: any;
  name: string;
  rules?: object;
  placeholder?: string;
  label?: string;
  isValidate?: boolean;
  inputStyle?: object;
  editable?: boolean;
};
const InputField: React.FC<InputFieldProps> = ({
  control,
  name,
  rules,
  placeholder,
  label,
  isValidate,
  inputStyle,
  editable = true,
}) => {
  return (
    <Controller
      control={control}
      name={name}
      rules={rules}
      render={({
        field: { onChange, onBlur, value },
        fieldState: { error },
      }) => (
        <>
          <View style={{ flexDirection: 'row', alignItems: 'center' }}>
            {label && <Text style={[style.label]}>{label}</Text>}
            {isValidate && <Text style={{ color: 'red' }}>*</Text>}
          </View>
          <TextInput
            style={[style.input, inputStyle]}
            placeholder={placeholder}
            onBlur={onBlur}
            placeholderTextColor="#c0c0c0"
            onChangeText={onChange}
            editable={editable}
            value={value}
          />
          {error && <Text >{error.message}</Text>}
        </>
      )}
    />
  );
};

const style = StyleSheet.create({
  input: {
    borderRadius: 10,
    paddingVertical: 10,
    marginBottom: 10,
    paddingHorizontal: 20,
    backgroundColor: '#f2f2f2',
    color: '#000',
  },
  label: {
    color: 'grey',
    fontSize: 14,
    marginLeft: 5,
  },
});

export default InputField;
