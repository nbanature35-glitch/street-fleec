import { Product } from '../../utils/products';
import { useCart } from '../../context/CartContext';

interface ProductCardProps {
  product: Product;
}

const ProductCard = ({ product }: ProductCardProps) => {
  const { addToCart } = useCart();

  return (
    <div 
      className="group flex flex-col space-y-4 cursor-pointer"
      onClick={() => addToCart(product)}
    >
      <div className="relative aspect-[3/4] overflow-hidden bg-zinc-50">
        <img 
          src={product.image} 
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
        />
        {/* Quick Add Overlay */}
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-all duration-300 flex items-end justify-center pb-6">
          <button className="opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 transition-all duration-500 bg-white text-black px-8 py-3 text-[9px] font-bold tracking-[0.3em] uppercase shadow-sm">
            Quick Add
          </button>
        </div>
      </div>
      
      <div className="space-y-1 px-1">
        <h3 className="text-[11px] font-bold tracking-[0.1em] uppercase text-black">
          {product.name}
        </h3>
        <p className="text-[10px] text-zinc-500 font-medium tracking-wider">
          ${product.price}.00 USD
        </p>
      </div>
    </div>
  );
};

export default ProductCard;
