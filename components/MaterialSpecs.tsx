import { ShieldCheck, Sparkles, Truck, MapPin } from "lucide-react";
import { STORE } from "@/lib/store";

const PILLARS = [
  {
    icon: ShieldCheck,
    title: "316L Зэвэрдэггүй ган",
    text: "Арьсанд харшил өгөхгүй, ус болон хөлсөнд өнгөө алдахгүй мэс заслын зэрэглэлийн суурь металл.",
  },
  {
    icon: Sparkles,
    title: "Gold & Platinum бүрээс",
    text: "14K–18K алтан болон S925 цагаан алтан өнгөлгөө нь удаан эдэлгээ, гүн гялалзалтыг хадгална.",
  },
  {
    icon: Truck,
    title: "24–48 цагийн хүргэлт",
    text: STORE.deliveryRule + " 150,000₮-с дээш захиалгад хүргэлт үнэгүй.",
  },
  {
    icon: MapPin,
    title: STORE.address,
    text: `Биечлэн ирж сонгох болон солилт хийх (72 цагийн дотор) боломжтой. Утас: ${STORE.phone}.`,
  },
];

export function MaterialSpecs() {
  return (
    <section id="atelier" className="section-block atelier-dark" aria-labelledby="atelier-heading">
      <div className="container">
        <div className="section-head">
          <div>
            <span className="eyebrow" style={{ color: "var(--accent-brass-bright)" }}>
              Craft &amp; Standards
            </span>
            <h2 id="atelier-heading" className="section-title">
              DIVINE Select стандарт ба нөхцөл
            </h2>
          </div>
          <p style={{ maxWidth: "46ch", margin: 0, color: "var(--ink-atelier-muted)", fontSize: "0.92rem" }}>
            {STORE.paymentRule} {STORE.exchangeRule}
          </p>
        </div>

        <div className="specs-grid">
          {PILLARS.map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.title} className="spec-card">
                <Icon size={22} color="var(--accent-brass-bright)" />
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
