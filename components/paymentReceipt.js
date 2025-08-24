import React from 'react';
import { Page, Text, View, Document, StyleSheet, PDFDownloadLink } from '@react-pdf/renderer';

const styles = StyleSheet.create({
  page: {
    padding: 30,
  },
  section: {
    marginBottom: 10,
  },
  title: {
    fontSize: 20,
    marginBottom: 20,
  },
  text: {
    fontSize: 12,
  },
  boldText: {
    fontSize: 12,
    fontWeight: 'bold',
  },
});

const PaymentReceipt = ({ facture }) => (
  <Document>
    <Page style={styles.page} >
      <View style={styles.section}>
        <Text style={styles.title}>Reçu de paiement</Text>
      </View>
      <View style={styles.section}>
        <Text style={styles.boldText}>Facture ID: </Text>
        <Text style={styles.text}>{facture.id}</Text>
      </View>
      <View style={styles.section}>
        <Text style={styles.boldText}>Montant: </Text>
        <Text style={styles.text}>{facture.montant} €</Text>
      </View>
      <View style={styles.section}>
        <Text style={styles.boldText}>Date de paiement: </Text>
        <Text style={styles.text}>{new Date(facture.datePaiement).toLocaleDateString()}</Text>
      </View>
      <View style={styles.section}>
        <Text style={styles.boldText}>Merci pour votre paiement !</Text>
      </View>
    </Page>
  </Document>
);

export default PaymentReceipt;
