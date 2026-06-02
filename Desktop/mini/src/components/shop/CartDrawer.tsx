import { X, Minus, Plus, Trash2 } from 'lucide-react';
import { useCart } from '../../context/CartContext';

const CartDrawer = () => {
  const { cart, removeFromCart, updateQuantity, totalPrice, isCartOpen, setIsCartOpen } = useCart();

  return (
    <>
      {/* Backdrop */}
      <div 
        className={`fixed inset-0 bg-black/40 z-[100] transition-opacity duration-500 ${
          isCartOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
        onClick={() => setIsCartOpen(false)}
      />

      {/* Drawer */}
      <div 
        className={`fixed top-0 right-0 h-full w-full sm:w-[480px] bg-white z-[110] transform transition-transform duration-500 ease-in-out ${
          isCartOpen ? 'translate-x-0' : 'translate-x-full'
        } flex flex-col shadow-2xl`}
      >
        {/* Header */}
        <div className="p-6 md:p-8 flex items-center justify-between border-b border-zinc-100">
          <h2 className="text-[12px] font-black tracking-[0.3em] uppercase text-black">Shopping Bag</h2>
          <button 
            onClick={() => setIsCartOpen(false)}
            className="p-2 hover:opacity-50 transition-opacity"
          >
            <X size={20} strokeWidth={1} />
          </button>
        </div>

        {/* Items List */}
        <div className="flex-grow overflow-y-auto p-6 md:p-8 no-scrollbar space-y-10">
          {cart.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center space-y-8 text-center">
              <p className="text-zinc-400 tracking-[0.2em] uppercase text-[10px] font-bold">Your bag is empty.</p>
              <button 
                onClick={() => setIsCartOpen(false)}
                className="text-[10px] font-bold tracking-[0.3em] uppercase border border-black px-12 py-4 hover:bg-black hover:text-white transition-all duration-300"
              >
                Shop New Arrivals
              </button>
            </div>
          ) : (
            cart.map((item) => (
              <div key={item.id} className="flex space-x-6 pb-6 border-b border-zinc-50">
                <div className="w-24 aspect-[3/4] bg-zinc-100 flex-shrink-0">
                  <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                </div>
                <div className="flex-grow flex flex-col justify-between py-1">
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="text-[11px] font-black tracking-[0.1em] uppercase text-black">{item.name}</h3>
                      <p className="text-[9px] text-zinc-400 uppercase tracking-widest mt-1 font-bold">{item.category}</p>
                    </div>
                    <button 
                      onClick={() => removeFromCart(item.id)}
                      className="text-zinc-300 hover:text-black transition-colors"
                    >
                      <Trash2 size={14} strokeWidth={1.5} />
                    </button>
                  </div>
                  
                  <div className="flex items-center justify-between mt-4">
                    <div className="flex items-center space-x-4 border border-zinc-100 px-2 py-1">
                      <button 
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        className="p-1 hover:text-zinc-400 transition-colors"
                      >
                        <Minus size={12} />
                      </button>
                      <span className="text-[10px] font-black">{item.quantity}</span>
                      <button 
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        className="p-1 hover:text-zinc-400 transition-colors"
                      >
                        <Plus size={12} />
                      </button>
                    </div>
                    <p className="text-[11px] font-black text-black">${item.price * item.quantity}.00</p>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        {cart.length > 0 && (
          <div className="p-8 border-t border-zinc-100 space-y-8 bg-zinc-50/50">
            <div className="flex justify-between items-end">
              <span className="text-[10px] font-bold tracking-[0.3em] uppercase text-zinc-400">Estimated Total</span>
              <span className="text-xl font-black text-black">${totalPrice}.00</span>
            </div>
            <div className="space-y-4">
              <button className="w-full bg-black text-white py-5 text-[10px] font-bold tracking-[0.4em] uppercase hover:bg-zinc-800 transition-all duration-500 shadow-xl">
                Checkout Now
              </button>
              <button 
                onClick={() => setIsCartOpen(false)}
                className="w-full text-[9px] font-bold tracking-[0.3em] uppercase text-zinc-400 hover:text-black transition-colors py-2"
              >
                Continue Shopping
              </button>
            </div>
          </div>
        )}
      </div>
    </>
  );
};

export default CartDrawer;
