import { Link, useParams } from 'react-router-dom';
import { Card, CardContent, CardHeader } from '@bettergov/kapwa/card';
import PageHeader from '../components/PageHeader';
import charterData from '../data/citizens-charter/citizens-charter.json';
import departments from '../data/directory/departments.json';
import barangays from '../data/directory/barangays.json';
import issuances from '../data/legislation/issuances.json';
import projectsData from '../data/transparency/projects.json';
import { usePageMeta } from '../lib/usePageMeta';

function Missing({ title }: { title: string }) {
  return (
    <section className="max-w-3xl mx-auto px-4 py-16">
      <h1 className="font-display text-3xl font-bold">{title}</h1>
      <p className="mt-3 text-kapwa-text-support">That record is not in the current Bayambang data.</p>
      <Link to="/" className="mt-6 inline-block text-kapwa-text-brand hover:underline">
        Back to the portal
      </Link>
    </section>
  );
}

export function ServiceDetailPage() {
  const { slug } = useParams();
  usePageMeta('/services');
  const service = charterData.services.find((item) => item.slug === slug);
  if (!service) return <Missing title="Service not found" />;

  return (
    <>
      <PageHeader
        eyebrow={`${service.office_division} · ${service.classification} · ${service.type_of_transaction}`}
        title={service.plain_language_name}
        description={service.service_name}
        breadcrumb="Service"
      />
      <section className="max-w-5xl mx-auto px-4 sm:px-6 py-8 grid gap-6">
        <Card>
          <CardHeader>
            <h2 className="font-display text-xl font-bold">Fees and time</h2>
          </CardHeader>
          <CardContent>
            <p className="text-sm">Processing time: {service.processing_time}</p>
            <p className="mt-2 text-sm">Fee: {service.fees.amount}</p>
            <p className="mt-2 text-sm text-kapwa-text-support">{service.fees.description}</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <h2 className="font-display text-xl font-bold">Requirements</h2>
          </CardHeader>
          <CardContent>
            <ul className="space-y-3 text-sm">
              {service.requirements.map((requirement) => (
                <li key={requirement.requirement}>
                  <div className="font-medium">{requirement.requirement}</div>
                  <div className="text-kapwa-text-disabled">Where to secure: {requirement.where_to_secure}</div>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <h2 className="font-display text-xl font-bold">Steps</h2>
          </CardHeader>
          <CardContent>
            <ol className="space-y-3 text-sm list-decimal pl-5">
              {service.client_steps.map((step) => (
                <li key={step.step}>{step.action}</li>
              ))}
            </ol>
            {service.website && (
              <a href={service.website} className="mt-4 inline-block text-kapwa-text-brand hover:underline" target="_blank" rel="noreferrer">
                Open the published online channel
              </a>
            )}
          </CardContent>
        </Card>
      </section>
    </>
  );
}

export function DepartmentDetailPage() {
  const { slug } = useParams();
  usePageMeta('/government');
  const office = departments.find((item) => item.slug === slug);
  if (!office) return <Missing title="Department not found" />;

  return (
    <>
      <PageHeader eyebrow={office.abbr} title={office.office_name} description={office.department_head.title} breadcrumb="Department" />
      <section className="max-w-3xl mx-auto px-4 sm:px-6 py-8">
        <Card>
          <CardContent>
            <dl className="grid gap-3 text-sm">
              <div>
                <dt className="text-kapwa-text-disabled">Head</dt>
                <dd className="font-semibold">{office.department_head.name}</dd>
              </div>
              <div>
                <dt className="text-kapwa-text-disabled">Address</dt>
                <dd>{office.address}</dd>
              </div>
              <div>
                <dt className="text-kapwa-text-disabled">Phone</dt>
                <dd>{office.department_head.contact ?? 'Placeholder — direct line not in current records. Municipal trunkline is (075) 633-0000.'}</dd>
              </div>
              <div>
                <dt className="text-kapwa-text-disabled">Email</dt>
                <dd>{office.email ?? 'Placeholder — email not in current records.'}</dd>
              </div>
            </dl>
          </CardContent>
        </Card>
      </section>
    </>
  );
}

export function BarangayDetailPage() {
  const { slug } = useParams();
  usePageMeta('/government');
  const barangay = barangays.find((item) => item.slug === slug);
  if (!barangay) return <Missing title="Barangay not found" />;

  return (
    <>
      <PageHeader
        eyebrow={`District ${barangay.district} · ${barangay.classification}`}
        title={barangay.barangay_name}
        description={barangay.address}
        breadcrumb="Barangay"
      />
      <section className="max-w-3xl mx-auto px-4 sm:px-6 py-8">
        <Card>
          <CardContent>
            <ul className="space-y-2 text-sm">
              {barangay.officials.map((official) => (
                <li key={official.role}>
                  <span className="text-kapwa-text-disabled">{official.role}: </span>
                  <span className="font-semibold">{official.name}</span>
                </li>
              ))}
            </ul>
            <p className="mt-4 text-sm text-kapwa-text-disabled">
              Placeholder — barangay street address, phone, and population are not in the current records.
            </p>
          </CardContent>
        </Card>
      </section>
    </>
  );
}

export function IssuanceDetailPage() {
  const { slug } = useParams();
  usePageMeta('/openlgu');
  const issuance = issuances.find((item) => item.slug === slug);
  if (!issuance) return <Missing title="Issuance not found" />;

  return (
    <>
      <PageHeader eyebrow={`${issuance.kind} · ${issuance.date}`} title={issuance.title} description={issuance.category} breadcrumb="Issuance" />
      <section className="max-w-3xl mx-auto px-4 sm:px-6 py-8">
        <Card>
          <CardContent>
            <p className="text-sm leading-relaxed">{issuance.summary}</p>
            <a href={issuance.sourceUrl} className="mt-4 inline-block text-kapwa-text-brand hover:underline" target="_blank" rel="noreferrer">
              Official record on bayambang.gov.ph
            </a>
          </CardContent>
        </Card>
      </section>
    </>
  );
}

export function ProjectDetailPage() {
  const { slug } = useParams();
  usePageMeta('/transparency');
  const project = projectsData.projects.find((item) => item.slug === slug);
  if (!project) return <Missing title="Project not found" />;

  return (
    <>
      <PageHeader eyebrow={`${project.sector} · ${project.status}`} title={project.title} description={project.location} breadcrumb="Project" />
      <section className="max-w-3xl mx-auto px-4 sm:px-6 py-8">
        <Card>
          <CardContent>
            <p className="text-sm">Funding: {project.funding}</p>
            <p className="mt-3 text-sm leading-relaxed">{project.impact}</p>
          </CardContent>
        </Card>
      </section>
    </>
  );
}
