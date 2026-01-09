interface ContentSectionProps {
  title: string
  html: string
}

export default function ContentSection({ title, html }: ContentSectionProps) {
  return (
    <div className="bg-white rounded-xl shadow-md p-6 md:p-8">
      <h2 className="text-2xl font-bold text-slate-900 mb-6">{title}</h2>
      <div 
        className="prose prose-slate max-w-none prose-headings:text-slate-900 prose-p:text-slate-700 prose-a:text-primary prose-strong:text-slate-900"
        dangerouslySetInnerHTML={{ __html: html }}
      />
    </div>
  )
}

