import { Eye, ExternalLink, Download, FileText } from 'lucide-react';
import { GoldCornerFrame } from './EditorialPrimitives';

/**
 * Reusable editorial certificate display component.
 * Renders ONLY when a real uploaded certificate (image or PDF) is provided.
 * Never fabricates or displays a fake certificate button.
 */
export default function CertificatePreviewCard({
  certificate,
  organization,
  role,
  dark = false,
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
      dark={dark}
      cornerSize={10}
      className={`overflow-hidden ${
        dark ? 'bg-[#101010] text-[#F5EFE5]' : 'bg-[#E9DFD0] text-[#101010]'
      } ${compact ? 'p-4' : 'p-5 sm:p-6'}`}
    >
      <div className="grid grid-cols-1 sm:grid-cols-12 gap-5 items-center">
        {/* Original Certificate Preview */}
        <button
          type="button"
          onClick={handlePreview}
          className={`sm:col-span-5 group relative block w-full overflow-hidden border-[0.75px] border-[#B69A68]/50 cursor-pointer ${
            dark ? 'bg-[#191817]' : 'bg-[#E3D6C4]'
          }`}
          aria-label={`Preview ${certificate.title}`}
        >
          {isPdf ? (
            <div className="aspect-[16/11] flex flex-col items-center justify-center p-4 text-center">
              <FileText className="w-7 h-7 text-[#B69A68] mb-2 stroke-[1.3]" />
              <span className="label-micro text-[#B69A68]">Original PDF</span>
            </div>
          ) : (
            <div className="aspect-[16/11] overflow-hidden bg-[#191817]">
              <img
                src={certificate.src}
                alt={certificate.title || `${organization} certificate`}
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
              />
            </div>
          )}
        </button>

        {/* Organization, Role & Actions */}
        <div className="sm:col-span-7 flex flex-col justify-between gap-3">
          <div>
            <p className="label-micro text-[#B69A68]">Verified Internship Certificate</p>
            <h4 className="mt-1.5 font-editorial text-2xl font-normal leading-snug">
              {organization || certificate.organization}
            </h4>
            <p
              className={`mt-0.5 text-xs uppercase tracking-[0.18em] ${
                dark ? 'text-[#F5EFE5]/68' : 'text-[#4B4035]'
              }`}
            >
              {role || certificate.role}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 pt-1">
            <button
              type="button"
              onClick={handlePreview}
              className={`inline-flex items-center gap-2 px-4 py-2 text-[10px] uppercase tracking-[0.2em] font-medium transition-colors cursor-pointer ${
                dark
                  ? 'bg-[#E9DFD0] text-[#101010] hover:bg-[#C6AC7E]'
                  : 'bg-[#101010] text-[#F5EFE5] hover:bg-[#191817] border-[0.75px] border-[#101010] hover:border-[#B69A68]'
              }`}
            >
              <Eye className="w-3.5 h-3.5" />
              <span>View Certificate</span>
            </button>

            <a
              href={certificate.src}
              target="_blank"
              rel="noreferrer"
              className={`inline-flex items-center gap-1.5 px-3 py-2 text-[10px] uppercase tracking-[0.18em] border-[0.75px] transition-colors ${
                dark
                  ? 'border-[#B69A68]/45 text-[#F5EFE5]/80 hover:border-[#C6AC7E] hover:text-[#F5EFE5]'
                  : 'border-[#B69A68]/55 text-[#4B4035] hover:border-[#101010] hover:text-[#101010]'
              }`}
            >
              <span>Open</span>
              <ExternalLink className="w-3 h-3 text-[#B69A68]" />
            </a>

            <a
              href={certificate.src}
              download
              aria-label="Download certificate"
              className={`p-2 border-[0.75px] transition-colors ${
                dark
                  ? 'border-[#B69A68]/45 text-[#C6AC7E] hover:border-[#C6AC7E]'
                  : 'border-[#B69A68]/55 text-[#4B4035] hover:border-[#101010]'
              }`}
              title="Download certificate"
            >
              <Download className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </div>
    </GoldCornerFrame>
  );
}
