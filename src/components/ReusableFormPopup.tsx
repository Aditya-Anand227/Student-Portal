import React, { useState } from 'react';
import { Keyboard, Modal, StyleSheet, Text, TextInput, TouchableOpacity, TouchableWithoutFeedback, View } from 'react-native';
import { Fonts } from '../constants/fontFamily';
import fontStyle from '../constants/fontStyle';
import spacing from '../constants/spaceing';
import { validateEmail, validatePhone } from '../utils/utils';
import CustomAlert from './customAlert';

interface Props {
  visible: boolean;
  onClose: () => void;
  onSubmit: (data: { name: string; email: string; phone: string }) => void;
  themeColors: any;
}

const ReusableFormPopup: React.FC<Props> = ({ visible, onClose, onSubmit, themeColors }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [error, setError] = useState('');
  const [alertVisible, setAlertVisible] = useState(false);

  const handleSubmit = () => {
    if (!name.trim() || !email.trim() || !phone.trim()) {
      setError('All fields are required.');
      setAlertVisible(true);
      return;
    }
    if (!validateEmail(email)) {
      setError('Please enter a valid email address.');
      setAlertVisible(true);
      return;
    }
    if (!validatePhone(phone)) {
      setError('Please enter a valid phone number.');
      setAlertVisible(true);
      return;
    }
    setError('');
    onSubmit({ name, email, phone });
    setName('');
    setEmail('');
    setPhone('');
    onClose();
  };

  const handleClose = () => {
    setError('');
    setName('');
    setEmail('');
    setPhone('');
    onClose();
  };

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={handleClose}
    >
      <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
        <View style={styles.overlay}>
          <View style={[styles.popup, { backgroundColor: themeColors.popupBackground || themeColors.surface || '#fff' }]}>  
            <Text style={[styles.title, { color: themeColors.popupText || themeColors.secondary }]}>Refer a Friend</Text>
            <TextInput
              style={[styles.input, { borderColor: themeColors.onPrimary , color: themeColors.popupText || themeColors.onPrimary }]}
              placeholder="Name"
              placeholderTextColor={'grey'}
              value={name}
              onChangeText={setName}
            />
            <TextInput
              style={[styles.input, { borderColor: themeColors.onPrimary, color: themeColors.popupText || themeColors.onPrimary }]}
              placeholder="Email ID"
              placeholderTextColor={'grey'}
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
              autoCapitalize="none"
            />
            <TextInput
              style={[styles.input, { borderColor: themeColors.onPrimary, color: themeColors.popupText || themeColors.onPrimary }]}
              placeholder="Phone Number"
              placeholderTextColor={'grey'}
              value={phone}
              onChangeText={setPhone}
              keyboardType="phone-pad"
            />
            <View style={styles.buttonRow}>
              <TouchableOpacity style={[styles.button, { backgroundColor: themeColors.section }]} onPress={handleClose}>
                <Text style={[styles.buttonText, { color: themeColors.onPrimary }]}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity style={[styles.button, { backgroundColor: themeColors.secondary }]} onPress={handleSubmit}>
                <Text style={[styles.buttonText, { color: themeColors.primary }]}>Submit</Text>
              </TouchableOpacity>
            </View>
          </View>
          <CustomAlert
            visible={alertVisible && !!error}
            onClose={() => setAlertVisible(false)}
            title="Error"
            message={error}
            confirmText="OK"
            onConfirm={() => setAlertVisible(false)}
            type="danger"
            themeColors={themeColors}
          />
        </View>
      </TouchableWithoutFeedback>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(15, 15, 15, 0.6)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  popup: {
    width: '90%',
    borderRadius: spacing.extraLarge,
    padding: spacing.major,
    elevation: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.18,
    shadowRadius: 12,
    borderWidth: 2,
    borderColor: '#e0e0e0',
  },
  title: {
    ...fontStyle.Major_Title,
    color: '#222',
    fontFamily: Fonts.SpaceMonoRegular,
    textAlign: 'center',
    marginBottom: spacing.minor,
    letterSpacing: 0.5,
  },
  input: {
    borderWidth: 1.5,
    borderRadius: spacing.small,
    padding: spacing.body,
    marginBottom: spacing.minor,
    fontSize: 16,
    fontFamily: Fonts.SpaceMonoRegular,
    backgroundColor: '#fafbfc',
    color: '#222',
  },
  error: {
    color: 'red',
    marginBottom: spacing.mini,
    textAlign: 'center',
    fontFamily: Fonts.SpaceMonoRegular,
    fontSize: 14,
  },
  buttonRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: spacing.minor,
    gap: spacing.small,
  },
  button: {
    flex: 1,
    paddingVertical: spacing.body,
    borderRadius: spacing.small,
    marginHorizontal: spacing.mini,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.10,
    shadowRadius: 2,
  },
  buttonText: {
    ...fontStyle.Minor_Title,
    fontFamily: Fonts.SpaceMonoRegular,
    letterSpacing: 0.5,
  },
});

export default ReusableFormPopup; 