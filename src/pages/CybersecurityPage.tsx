import Navbar from '../components/Navbar';
import CybersecurityHero from '../components/cybersecurity/CybersecurityHero';
import CybersecurityServices from '../components/cybersecurity/CybersecurityServices';
import ThreatProtection from '../components/cybersecurity/ThreatProtection';
import SecurityProcess from '../components/cybersecurity/SecurityProcess';
import ComplianceFrameworks from '../components/cybersecurity/ComplianceFrameworks';
import CyberSecurityCTA from '../components/cybersecurity/CyberSecurityCTA';
import Footer from '../components/Footer';
import { CtaStrip } from '../components/brand/CtaStrip';
import { CYBERSECURITY_ACTION } from '../components/cybersecurity/cybersecurityServices';
import { IT_PAGE_META } from '../lib/routeMeta';
import { usePageMeta } from '../lib/usePageMeta';

export default function CybersecurityPage() {
  usePageMeta(IT_PAGE_META['/cybersecurity']);
  return (
    <div className="min-h-screen bg-[var(--nw-cloud-white)]">
      <Navbar />
      <CybersecurityHero />
      <CybersecurityServices />
      <ThreatProtection />
      <CtaStrip actionLabel={CYBERSECURITY_ACTION} />
      <SecurityProcess />
      <ComplianceFrameworks />
      <CyberSecurityCTA />
      <Footer />
    </div>
  );
}
