import React, { useState } from 'react';
import { CreditCard, QrCode, DollarSign, Loader2, CheckCircle, XCircle } from 'lucide-react';
import { PaymentMethod, PaymentStatus } from '../../utils/constants'; // Assuming this file exists

const PaymentComponent = ({ onPaymentSuccess, onPaymentFailure, totalAmount }) => {
  const [selectedMethod, setSelectedMethod] = useState(PaymentMethod.CARD);
  const [paymentStatus, setPaymentStatus] = useState(PaymentStatus.IDLE);
  const [paymentMessage, setPaymentMessage] = useState('');

  const handlePayment = async (e) => {
    e.preventDefault();
    setPaymentStatus(PaymentStatus.PROCESSING);
    setPaymentMessage('Processing your payment...');

    try {
      // Simulate a network request to a payment gateway
      const response = await new Promise(resolve => setTimeout(() => {
        const isSuccess = Math.random() > 0.1; // 90% chance of success
        resolve({ success: isSuccess });
      }, 2000));

      if (response.success) {
        setPaymentStatus(PaymentStatus.SUCCESS);
        setPaymentMessage('Payment successful! Thank you for your purchase.');
        if (onPaymentSuccess) {
          onPaymentSuccess();
        }
      } else {
        setPaymentStatus(PaymentStatus.FAILED);
        setPaymentMessage('Payment failed. Please try a different method or contact support.');
        if (onPaymentFailure) {
          onPaymentFailure();
        }
      }
    } catch (error) {
      setPaymentStatus(PaymentStatus.FAILED);
      setPaymentMessage('An error occurred. Please try again.');
      if (onPaymentFailure) {
        onPaymentFailure();
      }
    }
  };

  const isProcessing = paymentStatus === PaymentStatus.PROCESSING;

  return (
    <div className="p-6 bg-white rounded-lg shadow-xl border border-gray-200">
      <h2 className="text-2xl font-bold text-gray-900 mb-4">Payment</h2>
      <div className="space-y-4">
        <div className="bg-gray-50 p-4 rounded-lg flex justify-between items-center mb-4">
          <span className="text-sm font-medium text-gray-600">Total Amount:</span>
          <span className="text-xl font-bold text-orange-600">₹{totalAmount.toFixed(2)}</span>
        </div>

        {/* Payment Methods */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <button
            onClick={() => setSelectedMethod(PaymentMethod.CARD)}
            className={`flex flex-col items-center justify-center p-4 rounded-lg border-2 ${selectedMethod === PaymentMethod.CARD ? 'border-orange-500 bg-orange-50' : 'border-gray-300 hover:border-orange-400'} transition-all`}
          >
            <CreditCard size={28} className={`${selectedMethod === PaymentMethod.CARD ? 'text-orange-600' : 'text-gray-500'}`} />
            <span className="mt-2 text-sm font-medium text-gray-700">Card</span>
          </button>
          <button
            onClick={() => setSelectedMethod(PaymentMethod.UPI)}
            className={`flex flex-col items-center justify-center p-4 rounded-lg border-2 ${selectedMethod === PaymentMethod.UPI ? 'border-orange-500 bg-orange-50' : 'border-gray-300 hover:border-orange-400'} transition-all`}
          >
            <QrCode size={28} className={`${selectedMethod === PaymentMethod.UPI ? 'text-orange-600' : 'text-gray-500'}`} />
            <span className="mt-2 text-sm font-medium text-gray-700">UPI/QR</span>
          </button>
          <button
            onClick={() => setSelectedMethod(PaymentMethod.CASH)}
            className={`flex flex-col items-center justify-center p-4 rounded-lg border-2 ${selectedMethod === PaymentMethod.CASH ? 'border-orange-500 bg-orange-50' : 'border-gray-300 hover:border-orange-400'} transition-all`}
          >
            <DollarSign size={28} className={`${selectedMethod === PaymentMethod.CASH ? 'text-orange-600' : 'text-gray-500'}`} />
            <span className="mt-2 text-sm font-medium text-gray-700">Cash</span>
          </button>
        </div>

        {paymentStatus === PaymentStatus.IDLE && (
          <button
            onClick={handlePayment}
            className="w-full mt-4 bg-orange-600 text-white py-3 rounded-lg font-semibold hover:bg-orange-700 transition-colors"
          >
            Pay Now
          </button>
        )}

        {paymentStatus === PaymentStatus.PROCESSING && (
          <div className="flex items-center justify-center space-x-2 mt-4 text-orange-600">
            <Loader2 className="w-5 h-5 animate-spin" />
            <span>{paymentMessage}</span>
          </div>
        )}

        {paymentStatus === PaymentStatus.SUCCESS && (
          <div className="flex items-center justify-center space-x-2 mt-4 text-green-600">
            <CheckCircle className="w-5 h-5" />
            <span>{paymentMessage}</span>
          </div>
        )}

        {paymentStatus === PaymentStatus.FAILED && (
          <div className="flex flex-col items-center justify-center space-y-2 mt-4 text-red-600">
            <XCircle className="w-5 h-5" />
            <span>{paymentMessage}</span>
            <button
              onClick={() => setPaymentStatus(PaymentStatus.IDLE)}
              className="mt-2 text-sm text-gray-500 hover:text-gray-700 underline"
            >
              Try Again
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default PaymentComponent;