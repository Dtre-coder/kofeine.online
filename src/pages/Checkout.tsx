import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, CreditCard, Banknote, MapPin, Clock, CheckCircle2, ShoppingBag } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { useStore } from '../store/useStore';

type DeliveryMethod = 'pickup' | 'delivery';
type PaymentMethod = 'card' | 'cash';

export default function Checkout() {
  const { cart, getCartTotal, clearCart } = useStore();
  const navigate = useNavigate();
  const total = getCartTotal();

  const [delivery, setDelivery] = useState<DeliveryMethod>('pickup');
  const [payment, setPayment] = useState<PaymentMethod>('card');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [comment, setComment] = useState('');
  const [success, setSuccess] = useState(false);

  if (cart.length === 0 && !success) {
    return (
      <div className="pt-20 min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="w-20 h-20 rounded-full bg-neutral-100 flex items-center justify-center mx-auto mb-4">
            <ShoppingBag size={32} className="text-neutral-300" />
          </div>
          <h2 className="text-xl font-display font-semibold text-neutral-900 mb-2">Корзина пуста</h2>
          <p className="text-sm text-neutral-400 mb-6">Добавьте что-нибудь вкусное!</p>
          <Link
            to="/"
            className="inline-flex items-center gap-2 px-6 py-2.5 bg-brand-600 text-white text-sm font-medium rounded-full hover:bg-brand-700 transition-colors"
          >
            К кофейням
          </Link>
        </div>
      </div>
    );
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSuccess(true);
    clearCart();
  };

  if (success) {
    return (
      <div className="pt-20 min-h-screen flex items-center justify-center bg-neutral-50/50">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center px-6 max-w-md"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: 'spring', delay: 0.2 }}
            className="w-20 h-20 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-6"
          >
            <CheckCircle2 size={40} className="text-green-500" />
          </motion.div>
          <h2 className="text-2xl font-display font-semibold text-neutral-900 mb-2">
            Заказ оформлен!
          </h2>
          <p className="text-neutral-500 mb-8">
            Ваш заказ принят. Мы уведомим вас, когда он будет готов.
          </p>
          <div className="space-y-3">
            <button
              onClick={() => navigate('/')}
              className="w-full py-3 bg-brand-600 text-white text-sm font-semibold rounded-2xl hover:bg-brand-700 transition-colors"
            >
              На главную
            </button>
            <button
              onClick={() => navigate('/map')}
              className="w-full py-3 bg-white text-neutral-700 text-sm font-medium rounded-2xl border border-neutral-200 hover:bg-neutral-50 transition-colors"
            >
              Открыть карту
            </button>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="pt-20 lg:pt-24 min-h-screen bg-neutral-50/50">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* Header */}
        <div className="flex items-center gap-3 mb-8">
          <Link
            to="/"
            className="p-2 rounded-full hover:bg-white border border-neutral-200 transition-colors"
          >
            <ArrowLeft size={16} />
          </Link>
          <h1 className="text-xl font-display font-semibold text-neutral-900">Оформление заказа</h1>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Order summary */}
          <div className="bg-white rounded-2xl p-5 border border-neutral-100">
            <h3 className="text-sm font-semibold text-neutral-900 mb-3">Ваш заказ</h3>
            <div className="space-y-3">
              {cart.map((item) => (
                <div key={item.id} className="flex items-center gap-3">
                  <img src={item.image} alt={item.name} className="w-10 h-10 rounded-lg object-cover" />
                  <div className="flex-1 min-w-0">
                    <span className="text-sm text-neutral-800 truncate block">{item.name}</span>
                    <span className="text-xs text-neutral-400">x{item.quantity}</span>
                  </div>
                  <span className="text-sm font-medium text-neutral-900">{item.price * item.quantity} ₽</span>
                </div>
              ))}
            </div>
            <div className="mt-4 pt-3 border-t border-neutral-100 flex items-center justify-between">
              <span className="text-sm text-neutral-500">Итого</span>
              <span className="text-lg font-semibold text-neutral-900">{total} ₽</span>
            </div>
          </div>

          {/* Contact */}
          <div className="bg-white rounded-2xl p-5 border border-neutral-100">
            <h3 className="text-sm font-semibold text-neutral-900 mb-3">Контакты</h3>
            <div className="space-y-3">
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Имя"
                required
                className="w-full px-4 py-3 rounded-xl border border-neutral-200 text-sm focus:outline-none focus:border-brand-400 transition-colors"
              />
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="Телефон"
                required
                className="w-full px-4 py-3 rounded-xl border border-neutral-200 text-sm focus:outline-none focus:border-brand-400 transition-colors"
              />
            </div>
          </div>

          {/* Delivery */}
          <div className="bg-white rounded-2xl p-5 border border-neutral-100">
            <h3 className="text-sm font-semibold text-neutral-900 mb-3">Способ получения</h3>
            <div className="grid grid-cols-2 gap-3">
              {[
                { value: 'pickup' as const, label: 'Самовывоз', icon: MapPin, desc: 'Заберу сам' },
                { value: 'delivery' as const, label: 'Доставка', icon: Clock, desc: '30-45 мин' },
              ].map((opt) => (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => setDelivery(opt.value)}
                  className={`p-4 rounded-xl border text-left transition-all ${
                    delivery === opt.value
                      ? 'border-brand-500 bg-brand-50'
                      : 'border-neutral-200 hover:border-neutral-300'
                  }`}
                >
                  <opt.icon size={18} className={delivery === opt.value ? 'text-brand-600' : 'text-neutral-400'} />
                  <span className="block text-sm font-medium text-neutral-800 mt-2">{opt.label}</span>
                  <span className="block text-xs text-neutral-400 mt-0.5">{opt.desc}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Payment */}
          <div className="bg-white rounded-2xl p-5 border border-neutral-100">
            <h3 className="text-sm font-semibold text-neutral-900 mb-3">Способ оплаты</h3>
            <div className="grid grid-cols-2 gap-3">
              {[
                { value: 'card' as const, label: 'Картой', icon: CreditCard },
                { value: 'cash' as const, label: 'Наличными', icon: Banknote },
              ].map((opt) => (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => setPayment(opt.value)}
                  className={`p-4 rounded-xl border text-left transition-all ${
                    payment === opt.value
                      ? 'border-brand-500 bg-brand-50'
                      : 'border-neutral-200 hover:border-neutral-300'
                  }`}
                >
                  <opt.icon size={18} className={payment === opt.value ? 'text-brand-600' : 'text-neutral-400'} />
                  <span className="block text-sm font-medium text-neutral-800 mt-2">{opt.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Comment */}
          <div className="bg-white rounded-2xl p-5 border border-neutral-100">
            <h3 className="text-sm font-semibold text-neutral-900 mb-3">Комментарий</h3>
            <textarea
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              placeholder="Пожелания к заказу..."
              className="w-full px-4 py-3 rounded-xl border border-neutral-200 text-sm resize-none h-20 focus:outline-none focus:border-brand-400 transition-colors placeholder:text-neutral-300"
            />
          </div>

          {/* Submit */}
          <button
            type="submit"
            className="w-full py-4 bg-brand-600 text-white text-sm font-semibold rounded-2xl hover:bg-brand-700 transition-colors shadow-lg shadow-brand-600/20"
          >
            Подтвердить заказ · {total} ₽
          </button>
        </form>
      </div>
    </div>
  );
}
