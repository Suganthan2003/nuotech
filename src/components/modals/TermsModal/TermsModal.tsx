import React, { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { X, Mail, Globe, Phone, ChevronRight } from 'lucide-react';

export interface TermsModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialSectionId?: string;
}

interface TermsSectionItem {
  id: string;
  num: string;
  title: string;
  paragraphs?: React.ReactNode[];
  bullets?: string[];
  bulletStyle?: 'disc' | 'square' | 'decimal';
  afterBullets?: React.ReactNode[];
}

const TERMS_SECTIONS: TermsSectionItem[] = [
  {
    id: 'sec-1',
    num: '1',
    title: 'Company Information',
    paragraphs: [
      <>
        <strong>Legal Name:</strong> SMARTOI LLP
      </>,
      <>
        <strong>Business Activities:</strong> Electronics, Automation, Smart Home &amp; Office
        Solutions, Solar &amp; Renewable Energy Solutions, Industrial Automation, Lighting
        Solutions, CCTV &amp; Security Systems, Embedded Systems, Custom Product Development,
        Machinery, Training and Technical Services.
      </>,
      'These Terms apply unless otherwise specifically agreed in writing between SMARTOI and the Customer.',
    ],
  },
  {
    id: 'sec-2',
    num: '2',
    title: 'Quotations and Offers',
    paragraphs: [
      'All quotations issued by SMARTOI are valid for the period specifically mentioned in the quotation.',
      <>
        If no validity period is mentioned, the quotation shall generally remain valid for{' '}
        <strong>15 days</strong> from the date of issue.
      </>,
      'Prices are subject to change based on component prices, supplier prices, exchange-rate fluctuations, transportation charges, taxes, and market conditions.',
      'A quotation does not constitute a confirmed order.',
      'An order shall be considered confirmed only after SMARTOI receives the required advance/payment and/or written order confirmation.',
      'Any modification requested after order confirmation may result in additional charges and/or revised delivery time.',
      'Verbal commitments shall not override the written quotation or order confirmation unless confirmed in writing by SMARTOI.',
    ],
  },
  {
    id: 'sec-3',
    num: '3',
    title: 'Taxes and Government Charges',
    paragraphs: [
      'Prices shall be exclusive or inclusive of GST as specifically mentioned in the quotation/invoice.',
      'Applicable GST and other statutory charges shall be payable by the Customer.',
      'Any change in applicable taxes, duties, government charges, or statutory fees after quotation shall be payable by the Customer where applicable.',
      "Government subsidies, incentives, rebates, approvals, and reimbursements are subject to the respective government authority's rules and eligibility conditions.",
    ],
  },
  {
    id: 'sec-4',
    num: '4',
    title: 'Orders and Payments',
    paragraphs: [
      <>
        <strong>Order Confirmation:</strong> An order shall be considered officially confirmed only
        after SMARTOI receives a minimum <strong>60% advance payment</strong> of the total order
        value, unless otherwise agreed in writing.
      </>,
      <>
        <strong>Balance Payment:</strong> The remaining <strong>40% balance amount</strong> shall be
        payable as per the payment schedule mentioned in the quotation, purchase order, or invoice.
      </>,
      'SMARTOI shall not be obligated to commence manufacturing, procurement, customization, installation, or dispatch until the required 60% advance payment has been received and confirmed.',
      'If the Customer delays or fails to make the required advance payment, SMARTOI may cancel, hold, or postpone the order without being liable for the resulting delay.',
      <>
        For customized, made-to-order, or specially procured products, the{' '}
        <strong>60% advance payment may be non-refundable</strong>, particularly where SMARTOI has
        already incurred procurement, manufacturing, design, development, or other project-related
        costs.
      </>,
      'Any additional work, modifications, accessories, transportation, installation, or other charges outside the original quotation shall be billed separately.',
      'SMARTOI may withhold delivery, installation, commissioning, documentation, or handover until all amounts due under the applicable payment terms have been received.',
      'All applicable GST and statutory charges shall be payable as specified in the quotation or invoice.',
      'Payment shall be made only through the payment methods officially accepted by SMARTOI. Payment shall be considered received only after successful credit/confirmation of the amount.',
      'Any special payment terms agreed in writing between SMARTOI and the Customer shall prevail over these standard payment terms.',
    ],
  },
  {
    id: 'sec-5',
    num: '5',
    title: 'Product Specifications',
    paragraphs: [
      'Product specifications, dimensions, features, photographs, drawings, and technical details may be subject to change due to product improvement, component availability, or manufacturing requirements.',
      'Minor variations in colour, finish, dimensions, appearance, or component brand shall not constitute a defect where the product remains functionally equivalent.',
      'Customized products shall be manufactured according to the specifications approved by the Customer.',
      'Once a customized design or production process has been approved, subsequent modifications may incur additional charges.',
      'Third-party components may be used where specified or where required for product functionality.',
    ],
  },
  {
    id: 'sec-6',
    num: '6',
    title: 'Customized Products and Development',
    paragraphs: [
      'For custom electronics, PCB, automation systems, machinery, software, embedded systems, or other customized solutions:',
      'The Customer shall provide accurate technical requirements, drawings, dimensions, operating conditions, and other necessary information.',
      'Any delay in receiving required information or approvals from the Customer may affect delivery timelines.',
      'Prototype approval may be required before final production.',
      'Development charges, design charges, tooling charges, prototype charges, and testing charges may be separately applicable.',
      'Unless specifically agreed in writing, development charges are not refundable.',
      'Changes requested after design approval may be treated as a new development/change request.',
      'SMARTOI shall not be responsible for performance limitations caused by inaccurate specifications or information supplied by the Customer.',
    ],
  },
  {
    id: 'sec-7',
    num: '7',
    title: 'Delivery',
    paragraphs: [
      'Delivery timelines are estimates unless a specific delivery date is expressly guaranteed in writing.',
      "Delivery may be affected by availability of components, manufacturing schedules, transportation, weather, government restrictions, supplier delays, or other circumstances beyond SMARTOI's reasonable control.",
      'Risk relating to the product may transfer to the Customer upon delivery or handover, as applicable.',
      <>
        The Customer shall inspect the product upon delivery and report visible damage or shortage
        within <strong>48 hours</strong>, unless another period is specified in the quotation.
      </>,
      'Delay in delivery shall not automatically entitle the Customer to cancel the order or claim damages unless specifically agreed in writing.',
    ],
  },
  {
    id: 'sec-8',
    num: '8',
    title: 'Installation and Commissioning',
    paragraphs: [
      'Where installation or commissioning is included:',
      'The Customer shall provide safe and suitable access to the installation location.',
      'The Customer shall provide required electricity, water, internet connectivity, structural support, permissions, and other site requirements unless otherwise agreed.',
      'Civil work, electrical work, plumbing, networking, fabrication, transportation, lifting equipment, or other additional work shall be charged separately unless expressly included in the quotation.',
      "Installation timelines may change due to site readiness or circumstances beyond SMARTOI's control.",
      'Installation shall be considered completed after testing and handover, subject to the agreed scope of work.',
    ],
  },
  {
    id: 'sec-9',
    num: '9',
    title: 'Site Conditions',
    paragraphs: [
      'The Customer is responsible for ensuring that the installation site is suitable and safe.',
      'SMARTOI shall not be responsible for delays, damage, additional costs, or performance issues caused by:',
    ],
    bullets: [
      'Inadequate electrical supply',
      'Poor earthing',
      'Voltage fluctuations',
      'Water leakage',
      'Structural weakness',
      'Unstable internet/network connection',
      'Improper environmental conditions',
      'Unauthorized modifications',
      'Inadequate space or access',
      'Existing wiring or equipment defects',
      'Other site conditions not disclosed before installation',
    ],
    bulletStyle: 'disc',
    afterBullets: ['Additional work required due to site conditions may be charged separately.'],
  },
  {
    id: 'sec-10',
    num: '10',
    title: 'Warranty',
    paragraphs: [
      'Warranty shall apply only for the period specifically mentioned in the quotation, invoice, warranty card, or product documentation.',
      'Warranty generally covers manufacturing defects under normal intended use.',
      'Warranty does not normally cover damage caused by:',
    ],
    bullets: [
      'Physical damage',
      'Water/moisture ingress',
      'Fire',
      'Lightning',
      'Power surge or voltage fluctuation',
      'Incorrect installation',
      'Improper use',
      'Unauthorized modification or repair',
      'Accidental damage',
      'Normal wear and tear',
      'Consumable items',
      'Damage caused by external equipment or environmental conditions',
    ],
    bulletStyle: 'square',
    afterBullets: [
      "Warranty service may be provided through repair, replacement of defective parts, or other remedy at SMARTOI's discretion, subject to the applicable warranty terms.",
      'Warranty does not automatically include transportation, dismantling, reinstallation, or site-visit charges unless specifically stated.',
      "Third-party products may be covered only according to the respective manufacturer's warranty policy.",
    ],
  },
  {
    id: 'sec-11',
    num: '11',
    title: 'Service and Maintenance',
    paragraphs: [
      'Service visits may be chargeable unless covered under warranty or an applicable Annual Maintenance Contract (AMC).',
      'Replacement parts, consumables, transportation, labour, and additional work may be charged separately.',
      'AMC services shall be governed by the specific AMC agreement.',
      'Failure to perform scheduled maintenance may affect equipment performance and warranty where applicable.',
    ],
  },
  {
    id: 'sec-12',
    num: '12',
    title: 'Solar and Renewable Energy Projects',
    paragraphs: [
      'For solar power systems and renewable energy projects:',
      'System generation depends on sunlight, weather, location, shading, system orientation, equipment efficiency, grid conditions, and other environmental factors.',
      'Any generation estimate provided by SMARTOI is an estimate and shall not be considered a guaranteed output.',
      'Government subsidy, net-metering, grid connectivity, approvals, and other benefits are subject to applicable government/DISCOM rules and customer eligibility.',
      'SMARTOI does not guarantee approval, subsidy sanction, or processing time where such matters are controlled by government authorities or third parties.',
      'Any statutory charges, application fees, inspection charges, or government-related expenses not included in the quotation shall be payable by the Customer.',
      "Solar equipment warranty shall be subject to the respective manufacturer's warranty conditions.",
    ],
  },
  {
    id: 'sec-13',
    num: '13',
    title: 'Smart Home, Automation and IoT Products',
    paragraphs: [
      'Smart products may depend on electricity, internet connectivity, Wi-Fi, mobile applications, cloud services, or third-party platforms.',
      'SMARTOI cannot guarantee uninterrupted operation of third-party internet, cloud, mobile, or communication services.',
      'Changes made by third-party service providers to their platforms, APIs, applications, or policies may affect functionality.',
      "The Customer is responsible for maintaining internet connectivity and appropriate network configuration unless included in SMARTOI's scope.",
      'Automation functions shall operate according to the agreed design and technical specifications.',
    ],
  },
  {
    id: 'sec-14',
    num: '14',
    title: 'Software, Firmware and Digital Services',
    paragraphs: [
      'Software, firmware, applications, dashboards, or digital systems supplied by SMARTOI shall be used only for their intended purpose.',
      'Unauthorized copying, modification, reverse engineering, redistribution, or commercial exploitation may be prohibited unless expressly permitted in writing.',
      'Where third-party software or services are used, their respective terms and licenses may also apply.',
      'SMARTOI may release updates, improvements, or security patches where applicable.',
    ],
  },
  {
    id: 'sec-15',
    num: '15',
    title: 'Intellectual Property',
    paragraphs: [
      'Unless otherwise agreed in writing:',
      'SMARTOI retains ownership of its proprietary designs, engineering methods, firmware, software, drawings, documentation, know-how, templates, and development processes.',
      "Payment for a product or service does not automatically transfer ownership of SMARTOI's underlying intellectual property.",
      'Customer-specific intellectual property arrangements shall be governed by a separate written agreement where applicable.',
      'The Customer shall not reproduce or commercially exploit SMARTOI proprietary designs without written permission.',
    ],
  },
  {
    id: 'sec-16',
    num: '16',
    title: 'Confidentiality',
    paragraphs: [
      'Both parties shall use reasonable efforts to protect confidential business, technical, commercial, pricing, design, and project information received from the other party.',
      'Confidential information shall not be disclosed to third parties except where:',
    ],
    bullets: [
      'Required by law',
      'Required by government authorities',
      'Necessary for project execution',
      'Authorized by the concerned party',
    ],
    bulletStyle: 'disc',
  },
  {
    id: 'sec-17',
    num: '17',
    title: 'Customer Responsibilities',
    paragraphs: ['The Customer shall:'],
    bullets: [
      'Provide accurate information and requirements.',
      'Provide timely approvals and decisions.',
      'Make payments according to agreed terms.',
      'Provide site access where required.',
      'Use products only for their intended purpose.',
      'Follow safety and operating instructions.',
      'Avoid unauthorized modifications or repairs.',
      'Maintain required electricity, internet, and environmental conditions.',
      'Obtain permissions/licenses where the responsibility is assigned to the Customer.',
    ],
    bulletStyle: 'decimal',
  },
  {
    id: 'sec-18',
    num: '18',
    title: 'Cancellation and Refund',
    bullets: [
      'Cancellation requests must be made in writing.',
      'Cancellation may be subject to deductions for procurement, manufacturing, customization, development, labour, transportation, taxes, and other costs already incurred.',
      'Customized, made-to-order, or specially procured products may not be eligible for cancellation/refund after production or procurement has commenced.',
      'Any refund approved by SMARTOI shall be processed after adjustment of applicable charges and outstanding amounts.',
      'Installation or service charges already incurred may not be refundable.',
    ],
    bulletStyle: 'decimal',
  },
  {
    id: 'sec-19',
    num: '19',
    title: 'Force Majeure',
    paragraphs: [
      'SMARTOI shall not be liable for failure or delay caused by circumstances beyond its reasonable control, including but not limited to:',
    ],
    bullets: [
      'Natural disasters',
      'Floods',
      'Fire',
      'Lightning',
      'Epidemics/pandemics',
      'War',
      'Government restrictions',
      'Strikes',
      'Transportation disruptions',
      'Supplier failures',
      'Shortage of components',
      'Power or network failures',
      'Regulatory changes',
      'Other unforeseen circumstances',
    ],
    bulletStyle: 'decimal',
    afterBullets: ['In such circumstances, delivery or service timelines may be reasonably extended.'],
  },
  {
    id: 'sec-20',
    num: '20',
    title: 'Limitation of Liability',
    paragraphs: ['To the maximum extent permitted by applicable law:'],
    bullets: [
      'SMARTOI shall not be liable for indirect, incidental, special, or consequential losses arising from the use or inability to use a product or service.',
      "SMARTOI's liability, where legally applicable, shall generally be limited to the value of the affected product/service or the amount actually paid for the affected order, unless otherwise required by law or agreed in writing.",
      'SMARTOI shall not be responsible for losses arising from misuse, unauthorized modifications, improper maintenance, or failure to follow instructions.',
    ],
    bulletStyle: 'decimal',
    afterBullets: [
      'Nothing in these Terms is intended to exclude any liability that cannot legally be excluded.',
    ],
  },
  {
    id: 'sec-21',
    num: '21',
    title: 'Safety',
    paragraphs: [
      'The Customer shall operate equipment according to supplied instructions and applicable safety requirements.',
      'Products involving electrical power, machinery, automation, moving parts, high voltage, batteries, solar systems, or other potentially hazardous equipment must be installed and operated by appropriately qualified persons where required.',
      'SMARTOI may refuse installation or service if the site is considered unsafe.',
    ],
  },
  {
    id: 'sec-22',
    num: '22',
    title: 'Third-Party Products and Services',
    paragraphs: [
      'SMARTOI may supply or integrate products manufactured by third parties.',
      'The warranty, technical specifications, limitations, and support conditions of such products may be governed by the respective manufacturer or service provider.',
      'SMARTOI shall assist the Customer in obtaining applicable support where reasonably possible.',
    ],
  },
  {
    id: 'sec-23',
    num: '23',
    title: 'Data and Privacy',
    paragraphs: [
      'SMARTOI may collect and process Customer information required for quotation, order processing, billing, installation, warranty, service, communication, and business operations.',
      "Customer information shall be handled in accordance with applicable laws and SMARTOI's privacy practices.",
      'Where smart/IoT systems collect operational or device data, the applicable product or service documentation may contain additional information regarding data handling.',
    ],
  },
  {
    id: 'sec-24',
    num: '24',
    title: 'Website and Digital Content',
    paragraphs: [
      "Information published on SMARTOI's website, social media, brochures, catalogues, or promotional materials is provided for general information.",
      'SMARTOI may update product specifications, pricing, services, images, and other content without prior notice.',
      'Errors or omissions in promotional materials shall not override the specifications stated in the confirmed quotation or agreement.',
    ],
  },
  {
    id: 'sec-25',
    num: '25',
    title: 'Third-Party Links and Platforms',
    paragraphs: [
      'SMARTOI may use or refer to third-party websites, applications, payment gateways, cloud platforms, manufacturers, service providers, and other external services.',
      'SMARTOI is not responsible for the availability, security, content, policies, or performance of third-party platforms.',
    ],
  },
  {
    id: 'sec-26',
    num: '26',
    title: 'Dispute Resolution',
    paragraphs: [
      'The parties shall first attempt to resolve any dispute through mutual discussion and good-faith negotiation.',
      'If the dispute cannot be resolved amicably, it shall be subject to the applicable laws of India.',
      'Unless otherwise agreed in writing, the courts having appropriate jurisdiction over the applicable SMARTOI business location shall have jurisdiction, subject to applicable law.',
    ],
  },
  {
    id: 'sec-27',
    num: '27',
    title: 'Governing Law',
    paragraphs: [
      <>
        These Terms shall be governed by and interpreted in accordance with the laws applicable in{' '}
        <strong>India</strong>.
      </>,
      'Applicable statutory and regulatory requirements shall prevail over any conflicting provision of these Terms.',
    ],
  },
  {
    id: 'sec-28',
    num: '28',
    title: 'Changes to Terms',
    paragraphs: [
      'SMARTOI may modify these Terms from time to time.',
      'The latest version published by SMARTOI shall apply to future orders and services, unless a separate written agreement provides otherwise.',
    ],
  },
  {
    id: 'sec-29',
    num: '29',
    title: 'Severability',
    paragraphs: [
      'If any provision of these Terms is found to be invalid, illegal, or unenforceable, the remaining provisions shall continue to remain valid and enforceable to the extent permitted by law.',
    ],
  },
  {
    id: 'sec-30',
    num: '30',
    title: 'Entire Agreement',
    paragraphs: [
      'The quotation, purchase order, invoice, project agreement, warranty terms, and these Terms & Conditions together constitute the agreement between SMARTOI and the Customer for the applicable transaction.',
      'If there is a conflict between these Terms and a specific written agreement signed by both parties, the specific written agreement shall prevail for that transaction.',
    ],
  },
  {
    id: 'sec-31',
    num: '31',
    title: 'Customer Acceptance',
    paragraphs: [
      'By signing the quotation, issuing a purchase order, making payment, accepting delivery, or commencing use of SMARTOI products/services, the Customer confirms that they have read, understood, and accepted these Terms & Conditions.',
    ],
  },
];

export const TermsModal: React.FC<TermsModalProps> = ({
  isOpen,
  onClose,
  initialSectionId,
}) => {
  const bodyRef = useRef<HTMLDivElement | null>(null);
  const [activeId, setActiveId] = useState<string>('sec-1');

  // Lock background scroll and handle Escape key
  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [isOpen, onClose]);

  // Scroll to initial section (e.g., Privacy Policy -> Section 23) or top on open
  useEffect(() => {
    if (!isOpen) return;
    const timer = setTimeout(() => {
      if (initialSectionId) {
        const target = document.getElementById(initialSectionId);
        if (target) {
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
          setActiveId(initialSectionId);
          return;
        }
      }
      if (bodyRef.current) bodyRef.current.scrollTop = 0;
      setActiveId('sec-1');
    }, 60);
    return () => clearTimeout(timer);
  }, [isOpen, initialSectionId]);

  if (!isOpen) return null;

  const scrollToSection = (id: string) => {
    setActiveId(id);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return createPortal(
    <div
      className="tc-overlay"
      role="dialog"
      aria-modal="true"
      aria-label="SMARTOI LLP Terms and Conditions"
    >
      {/* Top Sticky Bar */}
      <header className="tc-topbar">
        <div className="tc-topbar-inner">
          <div className="tc-topbar-spacer" aria-hidden="true" />
          <div className="tc-logo-center">
            <img src="/img/logos-transparent.png" alt="SMARToi Logo" />
          </div>
          <div className="tc-topbar-right">
            <button
              type="button"
              onClick={onClose}
              className="tc-close"
              aria-label="Close Terms and Conditions"
              title="Close (Esc)"
            >
              <X size={22} />
            </button>
          </div>
        </div>
      </header>

      {/* Main Scrollable Content */}
      <div className="tc-scroll" ref={bodyRef}>
        <div className="tc-layout">
          {/* Left Sticky Table of Contents (Desktop) */}
          <aside className="tc-toc" aria-label="Sections index">
            <div className="tc-toc-head">Sections (1 – 31)</div>
            <nav className="tc-toc-list">
              {TERMS_SECTIONS.map((s) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => scrollToSection(s.id)}
                  className={`tc-toc-item ${activeId === s.id ? 'is-active' : ''}`}
                >
                  <span className="tc-toc-num">{s.num.padStart(2, '0')}</span>
                  <span className="tc-toc-title">{s.title}</span>
                  <ChevronRight size={14} className="tc-toc-chev" />
                </button>
              ))}
            </nav>
          </aside>

          {/* Right Document Paper */}
          <main className="tc-paper">
            <div className="tc-doc-header">
              <div className="tc-doc-kicker">SMARTOI LLP</div>
              <h2>TERMS &amp; CONDITIONS</h2>
            </div>

            <div className="tc-sections">
              {TERMS_SECTIONS.map((sec) => (
                <section key={sec.id} id={sec.id} className="tc-sec">
                  <h3>
                    <span className="tc-sec-num">{sec.num}.</span> {sec.title}
                  </h3>

                  {sec.paragraphs?.map((p, idx) => (
                    <p key={idx}>{p}</p>
                  ))}

                  {sec.bullets && (
                    <ul className={`tc-list tc-list-${sec.bulletStyle || 'disc'}`}>
                      {sec.bullets.map((b, bIdx) => (
                        <li key={bIdx}>{b}</li>
                      ))}
                    </ul>
                  )}

                  {sec.afterBullets?.map((p, idx) => (
                    <p key={`after-${idx}`}>{p}</p>
                  ))}
                </section>
              ))}
            </div>

            {/* Official Contact Footer Block */}
            <footer className="tc-doc-footer">
              <div className="tc-doc-footer-brand">SMARTOI LLP</div>
              <div className="tc-doc-footer-grid">
                <a href="mailto:smartoillp@gmail.com" className="tc-doc-contact">
                  <Mail size={16} />
                  <span>smartoillp@gmail.com</span>
                </a>
                <a
                  href="https://www.smartoi.in"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="tc-doc-contact"
                >
                  <Globe size={16} />
                  <span>www.smartoi.in</span>
                </a>
                <div className="tc-doc-contact">
                  <Phone size={16} />
                  <span>+91 95850 76764 / +91 95850 76765</span>
                </div>
              </div>
              <div className="tc-doc-copy">© SMARTOI LLP. All Rights Reserved.</div>
            </footer>
          </main>
        </div>
      </div>

      <style>{`
        .tc-overlay {
          position: fixed;
          inset: 0;
          z-index: 99999;
          display: flex;
          flex-direction: column;
          background: #F1F5F9;
          color: #0F172A;
          font-family: 'Barlow', system-ui, -apple-system, 'Segoe UI', sans-serif;
          animation: tcFadeIn 0.22s ease;
        }
        .tc-overlay *, .tc-overlay *::before, .tc-overlay *::after {
          box-sizing: border-box;
        }
        @keyframes tcFadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }

        /* Top Bar */
        .tc-topbar {
          flex: none;
          background: #FFFFFF;
          border-bottom: 1px solid #E2E8F0;
          box-shadow: 0 4px 16px rgba(15, 23, 42, 0.05);
          z-index: 10;
        }
        .tc-topbar-inner {
          max-width: 1360px;
          margin: 0 auto;
          padding: 14px 28px;
          display: grid;
          grid-template-columns: 1fr auto 1fr;
          align-items: center;
          gap: 16px;
        }
        .tc-logo-center {
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .tc-logo-center img {
          display: block;
          height: 52px;
          width: auto;
          object-fit: contain;
        }
        .tc-topbar-right {
          display: flex;
          align-items: center;
          justify-content: flex-end;
        }
        .tc-close {
          width: 42px;
          height: 42px;
          border-radius: 50%;
          border: 1px solid #CBD5E1;
          background: #FFFFFF;
          color: #0F172A;
          display: grid;
          place-items: center;
          cursor: pointer;
          transition: background 0.2s ease, color 0.2s ease, border-color 0.2s ease, transform 0.2s ease;
        }
        .tc-close:hover {
          background: #0F172A;
          color: #FFFFFF;
          border-color: #0F172A;
          transform: rotate(90deg);
        }
        .tc-close:focus-visible {
          outline: 3px solid #0B63CE;
          outline-offset: 2px;
        }

        /* Scroll Container */
        .tc-scroll {
          flex: 1;
          overflow-y: auto;
          -webkit-overflow-scrolling: touch;
          padding: 32px 24px 64px;
        }
        .tc-layout {
          max-width: 1320px;
          margin: 0 auto;
          display: grid;
          grid-template-columns: 300px minmax(0, 1fr);
          gap: 32px;
          align-items: start;
        }

        /* Left TOC */
        .tc-toc {
          position: sticky;
          top: 0;
          background: #FFFFFF;
          border: 1px solid #E2E8F0;
          border-radius: 16px;
          padding: 18px 14px;
          max-height: calc(100vh - 130px);
          display: flex;
          flex-direction: column;
          box-shadow: 0 10px 28px rgba(15, 23, 42, 0.04);
        }
        .tc-toc-head {
          padding: 4px 10px 12px;
          font-size: 0.78rem;
          font-weight: 800;
          letter-spacing: 0.14em;
          text-transform: uppercase;
          color: #0F172A;
          border-bottom: 1px solid #E2E8F0;
          margin-bottom: 10px;
        }
        .tc-toc-list {
          overflow-y: auto;
          display: flex;
          flex-direction: column;
          gap: 2px;
          padding-right: 4px;
        }
        .tc-toc-item {
          width: 100%;
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 8px 10px;
          border: none;
          background: transparent;
          border-radius: 8px;
          text-align: left;
          cursor: pointer;
          color: #475569;
          font-family: inherit;
          font-size: 0.86rem;
          font-weight: 600;
          transition: background 0.18s ease, color 0.18s ease;
        }
        .tc-toc-item:hover {
          background: #F1F5F9;
          color: #0F172A;
        }
        .tc-toc-item.is-active {
          background: #EFF6FF;
          color: #0B63CE;
          font-weight: 700;
        }
        .tc-toc-num {
          font-size: 0.74rem;
          font-weight: 800;
          color: #64748B;
          min-width: 20px;
        }
        .tc-toc-item.is-active .tc-toc-num {
          color: #0B63CE;
        }
        .tc-toc-title {
          flex: 1;
          min-width: 0;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }
        .tc-toc-chev {
          opacity: 0;
          flex: none;
          transition: opacity 0.18s ease;
        }
        .tc-toc-item.is-active .tc-toc-chev,
        .tc-toc-item:hover .tc-toc-chev {
          opacity: 1;
        }

        /* Document Paper */
        .tc-paper {
          background: #FFFFFF;
          border: 1px solid #E2E8F0;
          border-radius: 20px;
          padding: clamp(28px, 4vw, 56px) clamp(22px, 5vw, 64px);
          box-shadow: 0 16px 40px rgba(15, 23, 42, 0.05);
        }
        .tc-doc-header {
          padding-bottom: 28px;
          border-bottom: 2px solid #E2E8F0;
          margin-bottom: 32px;
        }
        .tc-doc-kicker {
          font-size: 0.82rem;
          font-weight: 800;
          letter-spacing: 0.18em;
          color: #0B63CE;
          margin-bottom: 6px;
        }
        .tc-doc-header h2 {
          margin: 0 0 8px;
          font-size: clamp(1.75rem, 3vw, 2.35rem);
          font-weight: 800;
          color: #0F172A;
          letter-spacing: -0.02em;
        }
        .tc-doc-date {
          margin: 0 0 20px;
          font-size: 0.96rem;
          font-weight: 700;
          color: #059669;
        }
        .tc-doc-intro {
          margin: 0 0 12px;
          font-size: 1.02rem;
          line-height: 1.72;
          color: #334155;
        }
        .tc-doc-intro:last-child {
          margin-bottom: 0;
        }

        /* Sections */
        .tc-sections {
          display: flex;
          flex-direction: column;
          gap: 32px;
        }
        .tc-sec {
          padding-bottom: 28px;
          border-bottom: 1px solid #E2E8F0;
          scroll-margin-top: 24px;
        }
        .tc-sec:last-child {
          border-bottom: none;
          padding-bottom: 0;
        }
        .tc-sec h3 {
          margin: 0 0 14px;
          font-size: 1.25rem;
          font-weight: 800;
          color: #0F172A;
          line-height: 1.3;
        }
        .tc-sec-num {
          color: #0B63CE;
        }
        .tc-sec p {
          margin: 0 0 12px;
          font-size: 1rem;
          line-height: 1.72;
          color: #334155;
        }
        .tc-sec p:last-child {
          margin-bottom: 0;
        }

        .tc-list {
          margin: 8px 0 14px;
          padding-left: 24px;
          display: flex;
          flex-direction: column;
          gap: 6px;
          color: #334155;
          font-size: 0.98rem;
          line-height: 1.65;
        }
        .tc-list-disc { list-style-type: disc; }
        .tc-list-square { list-style-type: square; }
        .tc-list-decimal { list-style-type: decimal; }

        /* Document Footer */
        .tc-doc-footer {
          margin-top: 40px;
          padding-top: 28px;
          border-top: 2px solid #0F172A;
          display: flex;
          flex-direction: column;
          gap: 16px;
        }
        .tc-doc-footer-brand {
          font-size: 1.1rem;
          font-weight: 800;
          letter-spacing: 0.06em;
          color: #0F172A;
        }
        .tc-doc-footer-grid {
          display: flex;
          flex-wrap: wrap;
          gap: 18px 28px;
        }
        .tc-doc-contact {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          font-size: 0.95rem;
          font-weight: 600;
          color: #0B63CE;
          text-decoration: none;
        }
        a.tc-doc-contact:hover {
          text-decoration: underline;
        }
        .tc-doc-copy {
          font-size: 0.88rem;
          font-weight: 600;
          color: #64748B;
        }

        /* Tablet & Mobile */
        @media (max-width: 1024px) {
          .tc-layout {
            grid-template-columns: 1fr;
          }
          .tc-toc {
            display: none;
          }
        }
        @media (max-width: 640px) {
          .tc-topbar-inner {
            padding: 12px 16px;
          }
          .tc-logo-center img {
            height: 40px;
          }
          .tc-close {
            width: 38px;
            height: 38px;
          }
          .tc-scroll {
            padding: 16px 12px 48px;
          }
          .tc-paper {
            border-radius: 14px;
            padding: 22px 18px;
          }
          .tc-sec h3 {
            font-size: 1.12rem;
          }
        }
      `}</style>
    </div>,
    document.body
  );
};

export default TermsModal;
