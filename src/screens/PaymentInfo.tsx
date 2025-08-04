import { Ionicons } from '@expo/vector-icons';
import { RouteProp, useNavigation, useRoute } from '@react-navigation/native';
import { LinearGradient } from 'expo-linear-gradient';
import React from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useSelector } from 'react-redux';
import Header from '../components/Header';
import { RootState } from '../store';

type MainStackParamList = {
  PaymentInfo: { id: number };
};

type PaymentInfoRouteProp = RouteProp<MainStackParamList, 'PaymentInfo'>;

export default function PaymentInfo() {
  const themeColors = useSelector((state: RootState) => state.themeReducer.colors);
  const styles = style(themeColors);
  const route = useRoute<PaymentInfoRouteProp>();
  const navigation = useNavigation();
  const { id } = route.params || {};

  // Dummy data for demonstration
  const paidInstallments = [
    { name: 'Installment #1', amount: 5000, date: 'Jan 15, 2025', icon: 'checkmark-circle', iconColor: 'green' },
    { name: 'Installment #2', amount: 3000, date: 'Feb 15, 2025', icon: 'checkmark-circle', iconColor: 'green' },
  ];
  const pendingInstallments = [
    { name: 'Installment #3', amount: 5000, due: 'Jul 15', icon: 'time', iconColor: 'orange' },
    { name: 'Installment #4', amount: 5000, due: 'Aug 15', icon: 'time', iconColor: 'orange' },
    { name: 'Installment #3', amount: 5000, due: 'Jul 15', icon: 'time', iconColor: 'orange' },
    { name: 'Installment #4', amount: 5000, due: 'Aug 15', icon: 'time', iconColor: 'orange' },
  ];

  return (
    <SafeAreaView style={styles.safeArea}>
      <Header title="Payment Info" menubar customLeftIconPress={() => navigation.goBack()} />
      <ScrollView contentContainerStyle={{ flexGrow: 1, padding: 20 }}>
        <Text style={styles.sectionTitle}>PAID INSTALLMENTS</Text>
        {paidInstallments.map((i, idx) => (
          <LinearGradient
            key={idx}
            colors={[themeColors.surface, themeColors.background]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.card}
          >
            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
              <Ionicons name={i.icon as any} size={24} color={i.iconColor} style={{ marginRight: 10 }} />
              <Text style={styles.cardTitle}>{i.name}</Text>
            </View>
            <Text style={styles.cardAmount}>₹{i.amount} <Text style={styles.cardDate}>on {i.date}</Text></Text>
          </LinearGradient>
        ))}
        <Text style={[styles.sectionTitle, { marginTop: 32 }]}>PENDING INSTALLMENTS</Text>
        {pendingInstallments.map((i, idx) => (
          <LinearGradient
            key={idx}
            colors={[themeColors.surface, themeColors.background]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.card}
          >
            <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
              <View style={{ flexDirection: 'row', alignItems: 'center', flex: 1 }}>
                <Ionicons name={i.icon as any} size={24} color={i.iconColor} style={{ marginRight: 10 }} />
                <Text style={styles.cardTitle}>{i.name}</Text>
              </View>
              <TouchableOpacity style={styles.payNowSmallBtn}>
                <Ionicons name="card" size={16} color={'#fff'} />
                <Text style={styles.payNowSmallText}>Pay Now</Text>
              </TouchableOpacity>
            </View>
            <Text style={[styles.cardAmount, { color: 'orange' }]}>₹{i.amount} <Text style={styles.cardDate}>due on {i.due}</Text></Text>
          </LinearGradient>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

const style = (themeColors: any) => StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: themeColors.primary,
  },
  sectionTitle: {
    color: themeColors.secondary,
    fontWeight: 'bold',
    fontSize: 16,
    marginBottom: 12,
    marginTop: 8,
    letterSpacing: 1.2,
  },
  card: {
    backgroundColor: themeColors.surface,
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    borderWidth: 1,
    borderColor: themeColors.section,
  },
  cardTitle: {
    color: themeColors.onPrimary,
    fontWeight: 'bold',
    fontSize: 16,
    flex: 1,
  },
  cardAmount: {
    color: themeColors.onPrimary,
    fontWeight: 'bold',
    fontSize: 18,
    marginTop: 8,
  },
  cardDate: {
    color: themeColors.onPrimary,
    fontWeight: 'normal',
    fontSize: 14,
  },
  payNowSmallBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'orange',
    borderRadius: 6,
    paddingVertical: 4,
    paddingHorizontal: 10,
    marginLeft: 8,
  },
  payNowSmallText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 13,
    marginLeft: 4,
  },
}); 