import { Download, FileText, Eye } from 'lucide-react'

export default function CV() {
  return (
    <section id="cv" className="section-padding bg-soft">
      <div className="container-custom">
        <div className="text-center mb-14">
          <p className="section-subtitle">Documents</p>
          <h2 className="section-title">Mon Curriculum Vitae</h2>
          <div className="gold-line mx-auto" />
        </div>

        <div className="max-w-3xl mx-auto">
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
            {/* Preview area */}
            <div className="aspect-[3/4] max-h-[500px] bg-navy/5 flex flex-col items-center justify-center p-8 border-b border-gray-100">
              <div className="w-20 h-20 rounded-2xl bg-navy/10 flex items-center justify-center mb-4">
                <FileText size={40} className="text-navy/40" />
              </div>
              <p className="text-navy/60 font-medium mb-1">Aperçu du CV</p>
              <p className="text-navy/40 text-sm text-center max-w-xs">
                Placez votre fichier CV.pdf dans le dossier <code className="text-xs bg-navy/5 px-1 rounded">/public</code> 
                pour activer l'aperçu intégré et le téléchargement.
              </p>
              
              {/* When CV is available, replace the above with:
              <iframe 
                src="/CV_ADEMON_Franck.pdf" 
                className="w-full h-full"
                title="CV ADEMON Franck"
              />
              */}
            </div>

            {/* Actions */}
            <div className="p-6 flex flex-col sm:flex-row items-center justify-center gap-4">
              <a
                href="/CV_ADEMON_Franck.pdf"
                download
                className="btn-primary w-full sm:w-auto justify-center"
              >
                <Download size={18} />
                Télécharger mon CV
              </a>
              <a
                href="/CV_ADEMON_Franck.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary w-full sm:w-auto justify-center"
              >
                <Eye size={18} />
                Consulter en ligne
              </a>
            </div>
          </div>

          <p className="text-center text-navy/40 text-sm mt-6">
            Le fichier CV peut être facilement remplacé en mettant à jour le document PDF 
            dans le dossier public du site.
          </p>
        </div>
      </div>
    </section>
  )
}
