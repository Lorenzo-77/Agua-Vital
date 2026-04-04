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
      containerPrice: "$12.000", // Nuevo: Precio de venta del envase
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
      containerPrice: "$10.000", // Nuevo: Precio de venta del envase
      features: [
        "Formato más liviano y práctico",
        "Fácil de manipular",
        "Envío a domicilio sin cargo"
      ],
      isPopular: false
    },
    {
      title: "Dispenser",
      unitPrice: "$9.000",
      promoPrice: null, // Sin promo para este producto
      containerPrice: null,
      features: [
        "Accesorio esencial",
        "Material resistente y duradero",
        "Compatible con todos los bidones"
      ],
      isPopular: false
    }
  ];

  return (
    <section id="precios" className="pricing-section">
      <Container>
        <div className="pricing-header reveal">
          <h2>Nuestros Productos</h2>
          <p>Calidad y pureza directamente en tu hogar.</p>
        </div>
        
        <div className="pricing-grid">
          {products.map((product, index) => (
            <div key={index} className={`reveal delay-${(index + 1) * 100}`}>
              <PricingCard {...product} />
            </div>
          ))}
        </div>

        <div className="pricing-info-footer reveal delay-400">
          <p>* Los precios de los bidones corresponden a la recarga de agua. El envase se abona por única vez en el primer pedido.</p>
        </div>
      </Container>
    </section>
  );
}