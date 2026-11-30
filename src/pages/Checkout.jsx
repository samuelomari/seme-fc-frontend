import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Shield, ArrowLeft, CheckCircle2, ShoppingBag, Smartphone, CreditCard, Truck, Check } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { api } from '../services/api';

export default function Checkout() {
  const { cart, totalAmount, clearCart } = useCart();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    customerName: '',
    customerEmail: '',
    customerPhone: '',
    deliveryAddress: '',
    deliveryCounty: 'Kisumu',
    paymentMethod: 'MPESA',
    orderNotes: ''
  });

  const [loading, setLoading] = useState(false);
  const [createdOrder, setCreatedOrder] = useState(null);
  const [stkStatus, setStkStatus] = useState(null); // 'PROMPT_SENT', 'PAID', 'FAILED'
  const [mpesaReceipt, setMpesaReceipt] = useState('');

  if (cart.length === 0 && !createdOrder) {
    return (
      <div className="container mx-auto px-4 py-20 text-center max-w-md">
        <ShoppingBag className="w-16 h-16 text-slate-300 mx-auto mb-4" />
        <h2 className="font-heading font-black text-2xl text-slate-800">Your cart is empty</h2>
        <p className="text-sm text-slate-500 mt-2 mb-6">Select products from the club store to proceed with checkout.</p>
        <Link to="/shop" className="px-6 py-3 bg-emerald-600 text-white font-bold rounded-xl text-sm">
          Return to Store
        </Link>
      </div>
    );
  }

  // 1. Submit Order
  const handlePlaceOrder = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const payload = {
        ...form,
        items: cart.map(i => ({
          productId: i.productId,
          name: i.name,
          size: i.size,
          quantity: i.quantity,
          unitPrice: i.price
        }))
      };

      const res = await api.createOrder(payload);
      setCreatedOrder(res.order);
      clearCart();

      if (form.paymentMethod === 'MPESA') {
        // Trigger M-Pesa STK Push
        const mpesaRes = await api.initiateMpesa({
          orderId: res.order.id,
          phone: form.customerPhone
        });
        setStkStatus('PROMPT_SENT');
      }
    } catch (err) {
      alert('Error placing order: ' + err.message);
    } finally {
      setLoading(false);
    }
  };

  // 2. Simulate M-Pesa PIN Callback Confirmation (Daraja Backend Callback Simulation)
  const handleConfirmMpesa = async () => {
    setLoading(true);
    try {
      const res = await api.confirmMpesa({
        orderId: createdOrder.id,
        receiptNumber: 'QKH' + Math.random().toString(36).substring(2, 9).toUpperCase()
      });
      setCreatedOrder(res.order);
      setMpesaReceipt(res.order.mpesaReceiptNumber);
      setStkStatus('PAID');
    } catch (err) {
      alert('Failed to confirm payment: ' + err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container mx-auto px-4 py-12 max-w-5xl">
      <Link to="/shop" className="inline-flex items-center text-sm font-bold text-emerald-700 hover:underline mb-8">
        <ArrowLeft className="w-4 h-4 mr-1.5" /> Back to Store
      </Link>

      {/* SUCCESS / PAYMENT CONFIRMATION SCREEN */}
      {createdOrder && (
        <div className="bg-white rounded-3xl border border-slate-200 p-8 sm:p-12 shadow-xl max-w-2xl mx-auto text-center space-y-6">
          <div className="w-16 h-16 bg-emerald-100 text-emerald-700 rounded-full flex items-center justify-center mx-auto">
            <CheckCircle2 className="w-10 h-10" />
          </div>

          <div>
            <span className="text-xs font-black uppercase tracking-wider text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full">
              Order Confirmed
            </span>
            <h1 className="font-heading font-black text-3xl text-slate-900 mt-2">
              Thank You for Supporting Seme FC!
            </h1>
            <p className="text-sm font-mono text-slate-500 mt-1">
              Order Number: <strong className="text-slate-800">{createdOrder.orderNumber}</strong>
            </p>
          </div>

          {/* M-PESA STK Push Simulation Box */}
          {form.paymentMethod === 'MPESA' && stkStatus === 'PROMPT_SENT' && (
            <div className="p-6 bg-slate-900 text-white rounded-2xl border border-emerald-500/50 space-y-4 text-left">
              <div className="flex items-center space-x-3">
                <Smartphone className="w-6 h-6 text-emerald-400 animate-bounce" />
                <h3 className="font-heading font-bold text-base text-white">M-Pesa STK Prompt Dispatched</h3>
              </div>
              <p className="text-xs text-slate-300">
                A prompt for <strong>KES {createdOrder.totalAmountKES.toLocaleString()}</strong> has been sent to phone <strong className="text-amber-400">{form.customerPhone}</strong>.
              </p>
              <div className="p-3 bg-slate-800 rounded-xl text-xs text-emerald-300 font-mono">
                [Safaricom STK Notification]: Enter M-Pesa PIN on your mobile device to complete payment to Seme FC Paybill.
              </div>
              <button
                onClick={handleConfirmMpesa}
                disabled={loading}
                className="w-full py-3 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black rounded-xl text-xs shadow-md transition-all flex items-center justify-center space-x-2"
              >
                <span>{loading ? 'Verifying STK Callback...' : 'Simulate Customer Entered PIN & Verify Payment'}</span>
              </button>
            </div>
          )}

          {stkStatus === 'PAID' && (
            <div className="p-6 bg-emerald-50 text-emerald-950 rounded-2xl border border-emerald-200 text-left space-y-2">
              <div className="flex items-center text-sm font-black text-emerald-800">
                <Check className="w-5 h-5 mr-1" /> M-Pesa Payment Confirmed!
              </div>
              <div className="text-xs text-slate-700">
                Transaction Receipt: <span className="font-mono font-bold">{mpesaReceipt}</span>
              </div>
              <p className="text-xs text-slate-600">
                Your kit order is now being processed for delivery to <strong className="text-slate-900">{createdOrder.deliveryAddress}, {createdOrder.deliveryCounty}</strong>.
              </p>
            </div>
          )}

          <div className="border-t border-slate-100 pt-6 flex flex-col sm:flex-row justify-center gap-4">
            <Link to="/shop" className="px-6 py-2.5 bg-slate-100 text-slate-800 rounded-xl text-xs font-bold hover:bg-slate-200">
              Continue Shopping
            </Link>
            <Link to="/" className="px-6 py-2.5 bg-emerald-600 text-white rounded-xl text-xs font-bold hover:bg-emerald-700">
              Go to Club Home
            </Link>
          </div>
        </div>
      )}

      {/* CHECKOUT FORM & CART BREAKDOWN */}
      {!createdOrder && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Customer & Shipping Form */}
          <div className="lg:col-span-7 bg-white p-8 rounded-3xl border border-slate-200 shadow-sm space-y-6">
            <div>
              <h2 className="font-heading font-black text-2xl text-slate-900">Delivery & Checkout</h2>
              <p className="text-xs text-slate-500 mt-1">Please provide your contact and delivery location details.</p>
            </div>

            <form onSubmit={handlePlaceOrder} id="checkout-form" className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Full Name</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Sharon Achieng"
                  value={form.customerName}
                  onChange={(e) => setForm({ ...form, customerName: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-emerald-500 outline-hidden"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase mb-1">M-Pesa Phone Number</label>
                  <input
                    type="tel"
                    required
                    placeholder="0711223344"
                    value={form.customerPhone}
                    onChange={(e) => setForm({ ...form, customerPhone: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-emerald-500 outline-hidden"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Email Address</label>
                  <input
                    type="email"
                    placeholder="you@example.com"
                    value={form.customerEmail}
                    onChange={(e) => setForm({ ...form, customerEmail: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-emerald-500 outline-hidden"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Delivery County</label>
                  <select
                    value={form.deliveryCounty}
                    onChange={(e) => setForm({ ...form, deliveryCounty: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-emerald-500 outline-hidden"
                  >
                    <option value="Kisumu">Kisumu (Seme / Kombewa)</option>
                    <option value="Siaya">Siaya</option>
                    <option value="Nairobi">Nairobi</option>
                    <option value="Nakuru">Nakuru</option>
                    <option value="Mombasa">Mombasa</option>
                    <option value="Other">Other Nationwide</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Delivery Location / Estate</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Kombewa Center or Milimani"
                    value={form.deliveryAddress}
                    onChange={(e) => setForm({ ...form, deliveryAddress: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-emerald-500 outline-hidden"
                  />
                </div>
              </div>

              {/* Payment Method Selector */}
              <div className="pt-4 border-t border-slate-100">
                <label className="block text-xs font-bold text-slate-700 uppercase mb-2">Payment Method</label>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <label className={`p-4 rounded-2xl border-2 flex flex-col justify-between cursor-pointer transition-all ${
                    form.paymentMethod === 'MPESA' ? 'border-emerald-600 bg-emerald-50/50' : 'border-slate-200'
                  }`}>
                    <input
                      type="radio"
                      name="payment"
                      checked={form.paymentMethod === 'MPESA'}
                      onChange={() => setForm({ ...form, paymentMethod: 'MPESA' })}
                      className="hidden"
                    />
                    <div className="flex items-center justify-between">
                      <span className="font-heading font-black text-sm text-slate-900">M-Pesa</span>
                      <Smartphone className="w-4 h-4 text-emerald-600" />
                    </div>
                    <span className="text-[11px] text-slate-500 mt-2">STK Push to phone</span>
                  </label>

                  <label className={`p-4 rounded-2xl border-2 flex flex-col justify-between cursor-pointer transition-all ${
                    form.paymentMethod === 'CARD' ? 'border-emerald-600 bg-emerald-50/50' : 'border-slate-200'
                  }`}>
                    <input
                      type="radio"
                      name="payment"
                      checked={form.paymentMethod === 'CARD'}
                      onChange={() => setForm({ ...form, paymentMethod: 'CARD' })}
                      className="hidden"
                    />
                    <div className="flex items-center justify-between">
                      <span className="font-heading font-black text-sm text-slate-900">Card</span>
                      <CreditCard className="w-4 h-4 text-emerald-600" />
                    </div>
                    <span className="text-[11px] text-slate-500 mt-2">Visa / MasterCard</span>
                  </label>

                  <label className={`p-4 rounded-2xl border-2 flex flex-col justify-between cursor-pointer transition-all ${
                    form.paymentMethod === 'COD' ? 'border-emerald-600 bg-emerald-50/50' : 'border-slate-200'
                  }`}>
                    <input
                      type="radio"
                      name="payment"
                      checked={form.paymentMethod === 'COD'}
                      onChange={() => setForm({ ...form, paymentMethod: 'COD' })}
                      className="hidden"
                    />
                    <div className="flex items-center justify-between">
                      <span className="font-heading font-black text-sm text-slate-900">Pickup</span>
                      <Truck className="w-4 h-4 text-emerald-600" />
                    </div>
                    <span className="text-[11px] text-slate-500 mt-2">Pay on Matchday</span>
                  </label>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Order Notes (Optional)</label>
                <input
                  type="text"
                  placeholder="e.g. Please print jersey name or call before delivery"
                  value={form.orderNotes}
                  onChange={(e) => setForm({ ...form, orderNotes: e.target.value })}
                  className="w-full px-4 py-2 rounded-xl border border-slate-300 text-xs focus:ring-2 focus:ring-emerald-500 outline-hidden"
                />
              </div>
            </form>
          </div>

          {/* Cart Summary Column */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-slate-50 p-6 rounded-3xl border border-slate-200 space-y-4">
              <h3 className="font-heading font-black text-lg text-slate-900">Order Summary ({cart.length} items)</h3>
              <div className="divide-y divide-slate-200 max-h-72 overflow-y-auto">
                {cart.map((item) => (
                  <div key={`${item.productId}-${item.size}`} className="py-3 flex justify-between items-center text-xs">
                    <div className="flex items-center space-x-3">
                      <img src={item.imageUrl} alt={item.name} className="w-12 h-12 object-cover rounded-lg bg-white" />
                      <div>
                        <span className="font-bold text-slate-800 block">{item.name}</span>
                        <span className="text-slate-500">Size: {item.size} • Qty: {item.quantity}</span>
                      </div>
                    </div>
                    <span className="font-heading font-black text-slate-900">
                      KES {(item.price * item.quantity).toLocaleString()}
                    </span>
                  </div>
                ))}
              </div>

              <div className="border-t border-slate-200 pt-3 space-y-1.5 text-xs text-slate-600">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span className="font-bold text-slate-900">KES {totalAmount.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span>Delivery Fee</span>
                  <span className="font-bold text-emerald-700">Calculated on confirmation</span>
                </div>
                <div className="flex justify-between pt-2 border-t border-slate-200 text-base font-black text-slate-900">
                  <span>Total Amount</span>
                  <span className="text-emerald-800">KES {totalAmount.toLocaleString()}</span>
                </div>
              </div>

              <button
                type="submit"
                form="checkout-form"
                disabled={loading}
                className="w-full py-4 bg-emerald-600 hover:bg-emerald-700 text-white font-black rounded-xl text-sm transition-colors shadow-lg shadow-emerald-600/20"
              >
                {loading ? 'Processing Order...' : `Place Order (KES ${totalAmount.toLocaleString()})`}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
