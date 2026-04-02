import Button from './Button';
import './PricingCard.css';

export default function PricingCard({ title, unitPrice, promoPrice, promoQty, features, isPopular }) {
  // Número de WhatsApp configurado
  const waNumber = "5492664825711";
  const waMessage = encodeURIComponent(`Hola! Me interesa pedir el ${title}.`);

  return (
    <div className={`pricing-card ${isPopular ? 'popular' : ''}`}>
      {isPopular && <div className="popular-badge">Más Pedido</div>}
      
      <div className="pricing-card-header">
        <h3 className="pricing-title">{title}</h3>
        
        <div className="pricing-options">
          <div className="price-option">
            <span className="price-qty">1 x</span>
            <span className="price-value">{unitPrice}</span>
          </div>
          <div className="price-divider"></div>
          <div className="price-option promo">
            <span className="price-qty">Promo 2 x</span>
            <span className="price-value highlight">{promoPrice}</span>
          </div>
        </div>
      </div>

      <ul className="pricing-features">
        {features.map((feature, idx) => (
          <li key={idx}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <polyline points="20 6 9 17 4 12"></polyline>
            </svg>
            {feature}
          </li>
        ))}
      </ul>

      <div className="pricing-action">
        <Button 
          variant={isPopular ? 'primary' : 'secondary'} 
          className="w-100"
          onClick={() => window.open(`https://wa.me/${waNumber}?text=${waMessage}`, '_blank')}
        >
          Pedir por WhatsApp
        </Button>
      </div>
    </div>
  );
}