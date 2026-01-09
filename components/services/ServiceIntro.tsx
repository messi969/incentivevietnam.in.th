interface ServiceIntroProps {
  text: string
}

export default function ServiceIntro({ text }: ServiceIntroProps) {
  return (
    <div className="bg-gradient-to-r from-primary/10 to-secondary/10 border-l-4 border-primary rounded-lg p-6 shadow-sm">
      <p className="text-lg text-slate-800 leading-relaxed">
        {text}
      </p>
    </div>
  )
}

