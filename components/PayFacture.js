"use client";
import React, { useEffect, useState } from 'react';
import axios from 'axios';
import PaymentReceipt from './paymentReceipt'; // Assurez-vous que le chemin est correct
import { PDFDownloadLink } from '@react-pdf/renderer';
import { useRouter } from "next/navigation";
import NotFound from './notFound';
const PayFacture = ({ initialFactureId }) => {
  const [factureId, setFactureId] = useState(initialFactureId || '');
  const [facture, setFacture] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const router = useRouter();

  const navigateToProfile = (id) => {
    router.push(`/profile/${id}`);
  };
  
  useEffect(() => {
    if (initialFactureId) {
      fetchFacture(initialFactureId);
    }
  }, [initialFactureId]);

  const fetchFacture = async (id) => {
    setLoading(true);
    setError(null);
    const token = localStorage.getItem('userToken'); // Récupérer le token depuis le localStorage
    try {
      const response = await axios.get(`http://192.168.43.175:8080/api/factures/${id}`, {
        headers: {
          'Authorization': `Bearer ${token}` // Ajouter le token dans les en-têtes
        }
      });

      setFacture(response.data);
    } catch (err) {
      setError('Erreur lors de la récupération de la facture.');
      setFacture(null);
    } finally {
      setLoading(false);
    }
  };

  const handleFetchFacture = async () => {
    fetchFacture(factureId);
  };

  const handlePay = async () => {
    setLoading(true);
    setError(null);
    const token = localStorage.getItem('userToken'); // Récupérer le token depuis le localStorage
    try {
      const response = await axios.put(`http://192.168.43.175:8080/api/factures/pay/${factureId}`, null, {
        headers: {
          'Authorization': `Bearer ${token}` // Ajouter le token dans les en-têtes
        }
      });

      if (response.status === 200) {
        setFacture(response.data);
        
      }
    } catch (err) {
      setError('Erreur lors du paiement de la facture.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex justify-center items-center bg-gray-100">
      <div className="bg-white shadow-md rounded-lg p-8 min-h-screen w-full">
      <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-2 mb-4">
          <input
            type="text"
            value={factureId}
            onChange={(e) => setFactureId(e.target.value)}
            placeholder="Entrez l'ID de la facture"
            className="flex-1 px-4 py-2 border border-teal-500 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-600"
          />
          <button
            onClick={handleFetchFacture}
            disabled={loading}
            className="px-4 py-2 bg-teal-600 text-white rounded-lg hover:bg-teal-700 disabled:opacity-50"
          >
            {loading ? 'Chargement...' : 'Chercher la facture'}
          </button>
        </div>
        {(error || !facture ) && <NotFound></NotFound>}
        {facture && (
          <div className="bg-gray-100 p-4 rounded-lg">
            <h2 className="text-xl font-bold mb-2">Facture #{facture.id}</h2>
            <p className="mb-1">Montant: {facture.montant} DH</p>
            <p className="mb-1">Date d'émission: {new Date(facture.dateEmission).toLocaleDateString()}</p>
            <p className="mb-1">Date limite de paiement: {new Date(facture.dateLimitePaiement).toLocaleDateString()}</p>
            <p className="mb-1">État: {facture.estPayee ? 'Payée' : 'Non payée'}</p>
  
            {!facture.estPayee && (
              <button
                onClick={handlePay}
                disabled={loading}
                className="w-full mt-4 px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 disabled:opacity-50"
              >
                {loading ? 'Paiement en cours...' : 'Payer la facture'}
              </button>
            )}
            {facture.estPayee && (
              <div>
                <p className="mt-4 text-green-500">
                  Facture payée le {new Date(facture.datePaiement).toLocaleDateString()}
                </p>
                <PDFDownloadLink
                  document={<PaymentReceipt facture={facture} />}
                  fileName={`reçu_facture_${facture.id}.pdf`}
                  className="mt-4 inline-block px-4 py-2 bg-cyan-600 text-white rounded-lg hover:bg-cyan-700"
                >
                  
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-6">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M3 16.5v2.25A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75V16.5M16.5 12 12 16.5m0 0L7.5 12m4.5 4.5V3" />
                  </svg>

                </PDFDownloadLink>
              </div>
            )}
            
          </div>
        )}
        
      </div>
    </div>
  );
};

export default PayFacture;
