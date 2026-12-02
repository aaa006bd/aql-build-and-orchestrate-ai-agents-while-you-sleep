"use client"

const examples = [
  { question: "What services do you offer?", answer: "Aql retrieves the relevant service information from your business knowledge." },
  { question: "How can I get in touch?", answer: "Visitors can leave their contact details for your team to follow up." },
  { question: "Can you help me place an order?", answer: "Order handling is coming soon. For now, visitors can leave their details for your team." },
]

export function LiveAgentFeed() {
  return (
    <div className="rounded-2xl border border-black/[0.08] bg-white/70 p-6">
      <p className="text-[10px] tracking-widest text-black/40 uppercase mb-5">Illustrative conversations</p>
      <div className="space-y-4">
        {examples.map(item => (
          <div key={item.question} className="rounded-xl border border-black/[0.06] bg-black/[0.02] p-4">
            <p className="text-sm text-black/75 mb-2">{item.question}</p>
            <p className="text-xs text-black/45 leading-relaxed">{item.answer}</p>
          </div>
        ))}
      </div>
    </div>
  )
}
