import LegalShell from "@/components/LegalShell";

export const metadata = {
  title: "Politique de confidentialité",
  alternates: { canonical: "/confidentialite" },
  description: "Politique de confidentialité de Jungle.Block Solutions : aucune donnée personnelle collectée.",
};

export default function Confidentialite() {
  return (
    <LegalShell title="Politique de confidentialité">
        <section>
          <h2 className="text-white font-semibold text-base mb-2">Responsable du traitement</h2>
          <p>Vincent Raymond Jacques Fournier · Jungle.Block Solutions<br/>
          SIRET : 99521609000010 · Bayonne, France<br/>
          Email : fnr.vincent.pro@gmail.com</p>
        </section>
        <section>
          <h2 className="text-white font-semibold text-base mb-2">Données collectées</h2>
          <p>Ce site ne collecte aucune donnée personnelle directement. Aucun formulaire de contact ni cookie de tracking n&apos;est utilisé.</p>
        </section>
        <section>
          <h2 className="text-white font-semibold text-base mb-2">Cookies</h2>
          <p>Ce site n&apos;utilise pas de cookies à des fins publicitaires ou de tracking. Des cookies techniques peuvent être déposés pour le bon fonctionnement du site.</p>
        </section>
        <section>
          <h2 className="text-white font-semibold text-base mb-2">Vos droits</h2>
          <p>Conformément au RGPD, vous disposez d&apos;un droit d&apos;accès, de rectification et de suppression de vos données. Pour exercer ces droits : fnr.vincent.pro@gmail.com</p>
        </section>
    </LegalShell>
  )
}
