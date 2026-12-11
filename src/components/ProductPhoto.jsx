export default function ProductPhoto({ product, className = "" }) {
  return (
    <div className={`menu-product-photo ${className}`.trim()} data-tile={product.imageTile}>
      <img className="menu-product-image" src={product.image} alt="" loading="lazy" />
    </div>
  );
}
