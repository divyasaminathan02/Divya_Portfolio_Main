import { Eye, ExternalLink, Download, FileText } from 'lucide-react';
import { GoldCornerFrame } from './EditorialPrimitives';

/**
 * Reusable Royal Noir editorial certificate display component.
 * Renders ONLY when a real uploaded certificate (image or PDF) is provided.
 */
export default function CertificatePreviewCard({
  certificate,
  organization,
  role,
  compact = false,
  onViewCertificate,
}) {
  if (!certificate?.src) return null;

  const isPdf =
    certificate.type === 'pdf' || certificate.src.toLowerCase().endsWith('.pdf');

  const handlePreview = () => {
    onViewCertificate?.({
      type: 'document',
      title: certificate.title || `${organization} — ${role} Certificate`,
      subtitle: `${organization || certificate.organization} · ${role || certificate.role}`,
      file: certificate.src,
      fileType: isPdf ? 'pdf' : 'image',
      downloadUrl: certificate.src,
    });
  };

  return (
    <GoldCornerFrame
      showCorners
      cornerSize={10}
      className={`overflow-hidden surface-espresso text-[#F4EBD9] ${
        compact ? 'p-4' : 'p-5 sm:p-6'
      }`}
    >
      <div className="grid grid-cols-1 sm:grid-cols-12 gap-5 items-center">
        {/* Original Unmodified Certificate Preview */}
        <button
          type="button"
          onClick={handlePreview}
          className="sm:col-span-5 group relative block w-full overflow-hidden rounded-[4px] border-[1.25px] border-[#D8BD83]/75 hover:border-[#F0DDA7] bg-[#171412] cursor-pointer transition-colors"
          aria-label={`Preview ${certificate.title}`}
        >
          {isPdf ? (
            <div className="aspect-[16/11] flex flex-col items-center justify-center p-4 text-center">
              <FileText className="w-7 h-7 text-[#E4C77E] mb-2 stroke-[1.5]" />
              <span className="label-micro text-[#E4C77E]">Original PDF</span>
            </div>
          ) : (
            <div className="aspect-[16/11] overflow-hidden bg-[#171412]">
              <img
                src={certificate.src}
                alt={certificate.title || `${organization} certificate`}
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
              />
            </div>
          )}
        </button>

        {/* Organization, Role & Actions */}
        <div className="sm:col-span-7 flex flex-col justify-between gap-3">
          <div>
            <p className="label-micro text-[#E4C77E]">
              Verified Internship Certificate
            </p>
            <h4 className="mt-1.5 font-editorial text-2xl sm:text-3xl font-medium text-[#F4EBD9] leading-snug">
              {organization || certificate.organization}
            </h4>
            <p className="mt-1 text-xs uppercase tracking-[0.18em] font-medium text-[#CDBFA9]">
              {role || certificate.role}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <button
              type="button"
              onClick={handlePreview}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-xs uppercase tracking-[0.18em] btn-gold-primary cursor-pointer"
            >
              <Eye className="w-3.5 h-3.5" />
              <span>View Certificate</span>
            </button>

            <a
              href={certificate.src}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2.5 text-xs uppercase tracking-[0.18em] btn-outline-dark"
            >
              <span>Open</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>

            <a
              href={certificate.src}
              download
              aria-label="Download certificate"
              className="p-2.5 btn-outline-dark"
              title="Download certificate"
            >
              <Download className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>
    </GoldCornerFrame>
  );
}
