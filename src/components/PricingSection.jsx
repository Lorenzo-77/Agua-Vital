import Container from './Container';
import PricingCard from './PricingCard';
import './PricingSection.css';

export default function PricingSection() {
  const products = [
    {
      title: "Bidón 20 Litros",
      unitPrice: "$2.200",
      promoPrice: "$4.000",
      promoQty: "2 bidones",
      features: [
        "Ideal para el consumo familiar",
        "Máxima pureza garantizada",
        "Envío a domicilio sin cargo"
      ],
      isPopular: true
    },
    {
      title: "Bidón 12 Litros",
      unitPrice: "$1.800",
      promoPrice: "$3.500",
      promoQty: "2 bidones",
      features: [
        "Formato más liviano y práctico",
        "Fácil de manipular",
        "Envío a domicilio sin cargo"
      ],
      isPopular: false
    }
  ];

  return (
    <section id="precios" className="pricing-section">
      <Container>
        <div className="pricing-header reveal">
          <h2>Nuestros Precios</h2>
          <p>Servicio directo a domicilio. Transparencia en cada gota.</p>
        </div>
        
        <div className="pricing-grid">
          {products.map((product, index) => (
            <div key={index} className={`reveal delay-${(index + 1) * 100}`}>
              <PricingCard {...product} />
            </div>
          ))}
        </div>

        <div className="pricing-deposit-notice reveal delay-300">
          <div className="deposit-content">
            <h3>¿Es tu primer pedido y no tienes envase?</h3>
            <p>
              Si no cuentas con un bidón vacío para entregar a cambio, se abona un importe único de <strong>$10.000</strong> en concepto de envase. 
              En tus próximos pedidos, solo pagarás el valor de la recarga de agua.
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}