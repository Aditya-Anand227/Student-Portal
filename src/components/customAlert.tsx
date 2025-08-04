import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { Modal, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Fonts } from '../constants/fontFamily';
import fontStyle from '../constants/fontStyle';
import spacing from '../constants/spaceing';

interface CustomAlertProps {
  visible: boolean;
  onClose: () => void;
  title?: string;
  message?: string;
  confirmText?: string;
  cancelText?: string;
  onConfirm?: () => void;
  onCancel?: () => void;
  type?: 'info' | 'warning' | 'danger';
  themeColors?: any;
  actionText?: string;
  actionIcon?: React.ReactNode;
  onAction?: () => void;
  showCloseIcon?: boolean;
  children?: React.ReactNode;
}

const CustomAlert: React.FC<CustomAlertProps> = ({
  visible,
  onClose,
  title = 'Alert',
  message,
  confirmText = 'OK',
  cancelText = 'Cancel',
  onConfirm,
  onCancel,
  type = 'info',
  themeColors = {
    primary: '#fff',
    secondary: '#0077B5',
    surface: '#f5f5f5',
    onPrimary: '#222',
    section: '#e0e0e0',
  },
  actionText,
  actionIcon,
  onAction,
  showCloseIcon = false,
  children,
}) => {
  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onClose}
    >
      <View style={styles.overlay}>
        <View style={[
          styles.container,
          { backgroundColor: themeColors.primary, borderColor: themeColors.section, width: '90%', padding: 28 },
        ]}>
          {showCloseIcon && (
            <TouchableOpacity
              style={{ position: 'absolute', top: 16, right: 16, zIndex: 2 }}
              onPress={onClose}
            >
              <Ionicons name="close" size={28} color={themeColors.secondary} />
            </TouchableOpacity>
          )}
          <Text style={[styles.title, { color: themeColors.secondary, marginTop: showCloseIcon ? 16 : 0 }]}>{title}</Text>
          {children ? (
            <View style={{ width: '100%' }}>{children}</View>
          ) : (
            <Text style={[styles.message, { color: themeColors.onPrimary }]}>{message}</Text>
          )}
          <View style={styles.buttonRow}>
            {onCancel && !actionText && (
              <TouchableOpacity
                style={[styles.button, { backgroundColor: themeColors.section }]}
                onPress={() => {
                  onCancel();
                  onClose();
                }}
              >
                <Text style={[styles.buttonText, { color: themeColors.onPrimary }]}>{cancelText}</Text>
              </TouchableOpacity>
            )}
            {actionText && (
              <TouchableOpacity
                style={[styles.button, { backgroundColor: themeColors.secondary, flexDirection: 'row', alignItems: 'center', justifyContent: 'center' }]}
                onPress={onAction}
              >
                {actionIcon}
                <Text style={[styles.buttonText, { color: themeColors.primary, marginLeft: actionIcon ? 8 : 0 }]}>{actionText}</Text>
              </TouchableOpacity>
            )}
            {!actionText && (
              <TouchableOpacity
                style={[styles.button, { backgroundColor: themeColors.secondary }]}
                onPress={() => {
                  if (onConfirm) onConfirm();
                  onClose();
                }}
              >
                <Text style={[styles.buttonText, { color: themeColors.primary }]}>{confirmText}</Text>
              </TouchableOpacity>
            )}
          </View>
        </View>
      </View>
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
  container: {
    width: '80%',
    borderRadius: spacing.extraLarge,
    padding: spacing.major,
    borderWidth: 2,
    elevation: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.18,
    shadowRadius: 12,
    alignItems: 'center',
  },
  title: {
    ...fontStyle.Major_Title,
    fontFamily: Fonts.SpaceMonoRegular,
    textAlign: 'center',
    marginBottom: spacing.minor,
    letterSpacing: 0.5,
  },
  message: {
    ...fontStyle.Body_Regular,
    fontFamily: Fonts.SpaceMonoRegular,
    textAlign: 'center',
    marginBottom: spacing.major,
    color: '#222',
  },
  buttonRow: {
    flexDirection: 'row',
    justifyContent: 'center',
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

export default CustomAlert; 