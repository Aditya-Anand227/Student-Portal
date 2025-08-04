import { formatDateTime } from '@/src/utils/timer';
import React, { useState } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import DateTimePickerModal from 'react-native-modal-datetime-picker';

interface DateTimePickerProps {
  value: Date;
  onChange: (date: Date) => void;
  mode?: 'date' | 'time' | 'datetime';
  minimumDate?: Date;
  maximumDate?: Date;
  disabled?: boolean;
  placeholder?: string;
}

const DateTimePicker: React.FC<DateTimePickerProps> = ({
  value,
  onChange,
  mode = 'datetime',
  minimumDate,
  maximumDate,
  disabled = false,
  placeholder = 'Select date and time',
}) => {
  const [isVisible, setIsVisible] = useState(false);

  const handleConfirm = (date: Date) => {
    onChange(date);
    setIsVisible(false);
  };

  const getDisplayValue = () => {
    if (!value) return placeholder;
    
    if (mode === 'date') {
      return formatDateTime(value, 'MMM DD, YYYY');
    } else if (mode === 'time') {
      return formatDateTime(value, 'HH:mm A');
    }
    return formatDateTime(value, 'MMM DD, YYYY HH:mm A');
  };

  return (
    <View style={styles.container}>
      <TouchableOpacity
        onPress={() => !disabled && setIsVisible(true)}
        style={[styles.button, disabled && styles.disabled]}
        disabled={disabled}
      >
        <Text style={[styles.text, disabled && styles.disabledText]}>
          {getDisplayValue()}
        </Text>
      </TouchableOpacity>

      <DateTimePickerModal
        isVisible={isVisible}
        mode={mode}
        onConfirm={handleConfirm}
        onCancel={() => setIsVisible(false)}
        date={value || new Date()}
        minimumDate={minimumDate}
        maximumDate={maximumDate}
        isDarkModeEnabled={false}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: '100%',
  },
  button: {
    padding: 12,
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    backgroundColor: '#fff',
  },
  disabled: {
    backgroundColor: '#f5f5f5',
    borderColor: '#e0e0e0',
  },
  text: {
    fontSize: 16,
    color: '#333',
  },
  disabledText: {
    color: '#999',
  },
});

export default DateTimePicker;
