import { Headphones, Network, Shield, Wrench } from 'lucide-react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Services, { SERVICES_DEFAULT_DESCRIPTION, SERVICES_DEFAULT_TITLE } from '../components/Services';
import AreasWeServe from '../components/AreasWeServe';
import Contact from '../components/Contact';
import Footer from '../components/Footer';
import { cmsHeadline } from '../components/brand/cmsHeadline';
import { PageHeader } from '../components/brand/PageHeader';
import { ServiceScene } from '../components/brand/ServiceScene';
import { useContent } from '../lib/useContent';
import { IT_PAGE_META } from '../lib/routeMeta';
import { usePageMeta } from '../lib/usePageMeta';

/** The header's picture names the page's first three services, in the page's own words (the cards below it). */
const PICTURED = [
  { icon: Shield, label: 'Cybersecurity' },
  { icon: Headphones, label: 'Live IT Support' },
  { icon: Wrench, label: 'IT Repair & Upgrades' },
];

export default function ServicesPage() {
  usePageMeta(IT_PAGE_META['/services']);
  const content = useContent('services');
  return (
    <div className="min-h-screen bg-[var(--nw-cloud-white)]">
      <Navbar />
      <PageHeader
        breadcrumbs={IT_PAGE_META['/services'].breadcrumbs}
        title={cmsHeadline(content, SERVICES_DEFAULT_TITLE)}
        description={content.subheadline || SERVICES_DEFAULT_DESCRIPTION}
        actions={
          <>
            <Link to="/contact" className="btn-primary">
              Request an assessment
            </Link>
            <Link to="/pricing" className="btn-ghost-dark">See pricing</Link>
          </>
        }
        aside={<ServiceScene icon={Network} nodes={PICTURED} />}
      />
      <main>
        <Services variant="page" showOtherSpecialties />
        <AreasWeServe currentPath="/services" />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
