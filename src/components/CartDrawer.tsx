import React, { useState } from 'react';
import { X, Trash2, CreditCard, Lock, CheckCircle2, Building } from 'lucide-react';
import { Language, ScreeningOrder } from '../data/clearpointData';

export interface CartItem {
  id: string;
  name: string;
  price: number;
  billing: 'one-time' | 'monthly';
  quantity: number;
}

interface CartDrawerProps {
  isOpen: boolean;
  lang: Language;
  items: CartItem[];
  onClose: () => void;
  onUpdateQty: (id: string, delta: number) => void;
  onRemoveItem: (id: string) => void;
  onCheckoutSuccess: (orders: ScreeningOrder[]) => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  lang,
  items,
  onClose,
  onUpdateQty,
  onRemoveItem,
  onCheckoutSuccess,
}) => {
  const [paymentMethod, setPaymentMethod] = useState<'card' | 'wallet' | 'ach'>('card');
  const [promoCode, setPromoCode] = useState('');
  const [promoApplied, setPromoApplied] = useState(false);
  const [customerName, setCustomerName] = useState('');
  const [customerEmail, setCustomerEmail] = useState('');
  const [receiptId, setReceiptId] = useState<string | null>(null);

  if (!isOpen) return null;

  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const discount = promoApplied ? Math.round(subtotal * 0.1) : 0;
  const total = Math.max(0, subtotal - discount);

  const handleApplyPromo = () => {
    if (promoCode.trim().toUpperCase() === 'OMAHA10' || promoCode.trim().toUpperCase() === 'CLEAR10') {
      setPromoApplied(true);
    }
  };

  const handleCompleteOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName.trim() || !customerEmail.includes('@') || items.length === 0) return;

    const generatedOrders: ScreeningOrder[] = items.map((item, idx) => ({
      id: `CP-2026-${Math.floor(4500 + Math.random() * 4000) + idx}`,
      donorOrEmployee: customerName.trim(),
      company: paymentMethod === 'ach' ? 'Corporate ACH Account' : 'Direct Client Order',
      serviceName: `${item.name}${item.quantity > 1 ? ` (x${item.quantity})` : ''}`,
      mode: 'In-Clinic',
      scheduledAt: 'Ready to Schedule',
      location: 'Omaha, NE',
      status: 'Scheduled',
      amount: item.price * item.quantity,
      paymentStatus: item.billing === 'monthly' ? 'Subscription' : 'Paid',
    }));

    const invoiceRef = `INV-${Math.floor(100000 + Math.random() * 899999)}`;
    setReceiptId(invoiceRef);
    onCheckoutSuccess(generatedOrders);
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-zinc-950/60 backdrop-blur-xs" role="dialog" aria-modal="true">
      <div className="bg-white w-full max-w-md h-full flex flex-col border-l border-zinc-200 shadow-2xl">
        <div className="px-6 py-5 border-b border-zinc-200 bg-zinc-950 text-white flex items-center justify-between">
          <div>
            <p className="text-xs text-blue-400 font-semibold">
              {lang === 'en' ? 'Service Order & Billing' : 'Orden de Servicios y Pago'}
            </p>
            <h2 className="font-display text-lg font-bold">
              {lang === 'en' ? 'ClearPoint Checkout' : 'Caja ClearPoint'}
            </h2>
          </div>
          <button
            type="button"
            onClick={() => {
              setReceiptId(null);
              onClose();
            }}
            className="w-10 h-10 flex items-center justify-center text-zinc-300 hover:text-white border border-zinc-800 cursor-pointer"
            aria-label="Close checkout drawer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6">
          {receiptId ? (
            <div className="space-y-5 py-6">
              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-7 h-7 text-blue-700 shrink-0" />
                <div>
                  <h3 className="font-display text-lg font-bold text-zinc-950">
                    {lang === 'en' ? 'Order & Payment Confirmed' : 'Orden y Pago Confirmados'}
                  </h3>
                  <p className="text-sm text-zinc-600 mt-1">
                    {lang === 'en'
                      ? 'Your automated invoice and testing authorization have been added to your Client Portal account.'
                      : 'Su factura automática y autorización han sido agregadas a su Portal del Cliente.'}
                  </p>
                </div>
              </div>
              <div className="bg-zinc-50 border border-zinc-200 p-4 space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-zinc-500">Invoice Ref</span>
                  <span className="font-mono-tabular font-semibold">{receiptId}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-zinc-500">Payment Channel</span>
                  <span className="font-semibold">
                    {paymentMethod === 'card'
                      ? 'Stripe Card'
                      : paymentMethod === 'wallet'
                      ? 'Apple Pay / Google Pay'
                      : 'Corporate ACH'}
                  </span>
                </div>
              </div>
              <button
                type="button"
                onClick={() => {
                  setReceiptId(null);
                  onClose();
                }}
                className="w-full py-3 text-xs font-bold text-white bg-blue-700 hover:bg-blue-800 cursor-pointer"
              >
                {lang === 'en' ? 'Return to Site' : 'Volver al Sitio'}
              </button>
            </div>
          ) : items.length === 0 ? (
            <div className="text-center py-16 space-y-3">
              <p className="font-display text-base font-bold text-zinc-900">
                {lang === 'en' ? 'Your service order is empty' : 'Su orden está vacía'}
              </p>
              <p className="text-sm text-zinc-500">
                {lang === 'en'
                  ? 'Select any individual test, onboarding bundle, or employer subscription plan to begin.'
                  : 'Seleccione cualquier prueba o plan empresarial para comenzar.'}
              </p>
            </div>
          ) : (
            <form id="checkout-form" onSubmit={handleCompleteOrder} className="space-y-6">
              <div className="space-y-3">
                {items.map((item) => (
                  <div key={item.id} className="border border-zinc-200 p-4 flex items-start justify-between gap-3">
                    <div>
                      <p className="text-sm font-bold text-zinc-950">{item.name}</p>
                      <p className="text-xs text-zinc-500 mt-0.5 font-mono-tabular">
                        ${item.price}.00 {item.billing === 'monthly' ? '/ mo subscription' : 'one-time'}
                      </p>
                      <div className="flex items-center gap-2 mt-2">
                        <button
                          type="button"
                          onClick={() => onUpdateQty(item.id, -1)}
                          className="w-7 h-7 border border-zinc-300 text-xs font-bold hover:bg-zinc-100 cursor-pointer"
                        >
                          -
                        </button>
                        <span className="text-xs font-mono-tabular font-semibold px-1">{item.quantity}</span>
                        <button
                          type="button"
                          onClick={() => onUpdateQty(item.id, 1)}
                          className="w-7 h-7 border border-zinc-300 text-xs font-bold hover:bg-zinc-100 cursor-pointer"
                        >
                          +
                        </button>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => onRemoveItem(item.id)}
                      className="text-zinc-400 hover:text-red-600 p-1 cursor-pointer"
                      aria-label={`Remove ${item.name}`}
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>

              {/* Promo Code */}
              <div className="flex gap-2">
                <input
                  type="text"
                  value={promoCode}
                  onChange={(e) => setPromoCode(e.target.value)}
                  placeholder={lang === 'en' ? 'Promo code (try OMAHA10)' : 'Código promocional (OMAHA10)'}
                  className="flex-1 px-3 py-2 text-xs border border-zinc-300 focus:outline-none focus:border-blue-700"
                />
                <button
                  type="button"
                  onClick={handleApplyPromo}
                  className="px-4 py-2 text-xs font-bold bg-zinc-950 text-white hover:bg-zinc-800 cursor-pointer"
                >
                  {lang === 'en' ? 'Apply' : 'Aplicar'}
                </button>
              </div>

              {/* Billing Info */}
              <div className="space-y-3 pt-2 border-t border-zinc-200">
                <p className="text-xs font-bold uppercase tracking-wider text-zinc-500">
                  {lang === 'en' ? 'Account & Receipt Details' : 'Datos de Facturación'}
                </p>
                <input
                  type="text"
                  required
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder={lang === 'en' ? 'Full Name or Company Name *' : 'Nombre o Empresa *'}
                  className="w-full px-3 py-2 text-sm border border-zinc-300 focus:outline-none focus:border-blue-700"
                />
                <input
                  type="email"
                  required
                  value={customerEmail}
                  onChange={(e) => setCustomerEmail(e.target.value)}
                  placeholder={lang === 'en' ? 'Receipt Email Address *' : 'Correo para Recibo *'}
                  className="w-full px-3 py-2 text-sm border border-zinc-300 focus:outline-none focus:border-blue-700"
                />
              </div>

              {/* Stripe / Payment Method */}
              <div className="space-y-2.5 pt-2 border-t border-zinc-200">
                <p className="text-xs font-bold uppercase tracking-wider text-zinc-500">
                  {lang === 'en' ? 'Payment Method (Stripe Powered)' : 'Método de Pago (Stripe)'}
                </p>
                <div className="grid grid-cols-3 gap-2">
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('card')}
                    className={`p-2.5 border text-xs font-semibold flex flex-col items-center gap-1 cursor-pointer ${
                      paymentMethod === 'card'
                        ? 'border-blue-700 bg-blue-50 text-blue-800'
                        : 'border-zinc-200 text-zinc-700'
                    }`}
                  >
                    <CreditCard className="w-4 h-4" />
                    <span>Card</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('wallet')}
                    className={`p-2.5 border text-xs font-semibold flex flex-col items-center gap-1 cursor-pointer ${
                      paymentMethod === 'wallet'
                        ? 'border-blue-700 bg-blue-50 text-blue-800'
                        : 'border-zinc-200 text-zinc-700'
                    }`}
                  >
                    <Lock className="w-4 h-4" />
                    <span>Apple/G Pay</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('ach')}
                    className={`p-2.5 border text-xs font-semibold flex flex-col items-center gap-1 cursor-pointer ${
                      paymentMethod === 'ach'
                        ? 'border-blue-700 bg-blue-50 text-blue-800'
                        : 'border-zinc-200 text-zinc-700'
                    }`}
                  >
                    <Building className="w-4 h-4" />
                    <span>Corp ACH</span>
                  </button>
                </div>
              </div>
            </form>
          )}
        </div>

        {!receiptId && items.length > 0 && (
          <div className="p-6 border-t border-zinc-200 bg-zinc-50 space-y-3">
            <div className="space-y-1 text-sm">
              <div className="flex justify-between text-zinc-600">
                <span>Subtotal</span>
                <span className="font-mono-tabular">${subtotal}.00</span>
              </div>
              {promoApplied && (
                <div className="flex justify-between text-blue-700 font-semibold">
                  <span>Promo (10% Off)</span>
                  <span className="font-mono-tabular">-${discount}.00</span>
                </div>
              )}
              <div className="flex justify-between font-bold text-zinc-950 text-base pt-1 border-t border-zinc-200">
                <span>Total</span>
                <span className="font-mono-tabular">${total}.00</span>
              </div>
            </div>
            <button
              type="submit"
              form="checkout-form"
              className="w-full py-3.5 text-xs font-bold text-white bg-blue-700 hover:bg-blue-800 transition-colors cursor-pointer"
            >
              {lang === 'en' ? 'Authorize & Place Order' : 'Autorizar y Pagar Orden'}
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
