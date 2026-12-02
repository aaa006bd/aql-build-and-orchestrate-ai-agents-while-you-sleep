"use client"

import { useState, useEffect } from "react"

const STEPS = [
  {
    "num": "01",
    "title": "ADD KNOWLEDGE",
    "desc": "Provide the business content your assistant should use.",
    "file": "Illustrative example",
    "lang": "text",
    "code": [
      {
        "type": "plain",
        "text": "Example business knowledge"
      },
      {
        "type": "plain",
        "text": "Services: website design and maintenance"
      },
      {
        "type": "plain",
        "text": "Hours: Sunday–Thursday, 9am–6pm"
      },
      {
        "type": "plain",
        "text": "Contact: leave your details for a follow-up"
      }
    ]
  },
  {
    "num": "02",
    "title": "RETRIEVE CONTEXT",
    "desc": "Aql finds information relevant to each question.",
    "file": "Illustrative example",
    "lang": "text",
    "code": [
      {
        "type": "plain",
        "text": "Illustrative retrieval flow"
      },
      {
        "type": "plain",
        "text": "Visitor asks: When is your team available?"
      },
      {
        "type": "plain",
        "text": "Retrieve: business hours"
      },
      {
        "type": "plain",
        "text": "Use the relevant passage as answer context"
      }
    ]
  },
  {
    "num": "03",
    "title": "ANSWER QUESTIONS",
    "desc": "Generate a response using the retrieved context.",
    "file": "Illustrative example",
    "lang": "text",
    "code": [
      {
        "type": "plain",
        "text": "Example conversation"
      },
      {
        "type": "plain",
        "text": "Visitor: When is your team available?"
      },
      {
        "type": "plain",
        "text": "Aql: Our team is available Sunday–Thursday,"
      },
      {
        "type": "plain",
        "text": "9am–6pm, according to our business information."
      }
    ]
  },
  {
    "num": "04",
    "title": "CAPTURE LEADS",
    "desc": "Collect contact details from interested visitors.",
    "file": "Illustrative example",
    "lang": "text",
    "code": [
      {
        "type": "plain",
        "text": "Example lead capture conversation"
      },
      {
        "type": "plain",
        "text": "Visitor: I’d like to discuss a project."
      },
      {
        "type": "plain",
        "text": "Aql: Please share your contact details"
      },
      {
        "type": "plain",
        "text": "so our team can follow up with you."
      }
    ]
  }
]

function CodeLine({ line }: { line: (typeof STEPS)[0]["code"][0] }) {
  return <div className="text-[#444]">{line.text}</div>
}

export function DevExSection() {
  const [active, setActive] = useState(0)
  const [visible, setVisible] = useState(true)

  function selectStep(i: number) {
    if (i === active) return
    setVisible(false)
    setTimeout(() => {
      setActive(i)
      setVisible(true)
    }, 180)
  }

  // Auto-advance every 3s
  useEffect(() => {
    const t = setInterval(() => {
      setVisible(false)
      setTimeout(() => {
        setActive(prev => (prev + 1) % STEPS.length)
        setVisible(true)
      }, 180)
    }, 3200)
    return () => clearInterval(t)
  }, [])

  const step = STEPS[active]

  return (
    <section id="devex" className="py-32 px-6 md:px-12 lg:px-20 border-t border-black/[0.06]">
      <div className="max-w-6xl mx-auto">
        <div className="mb-16">
          <div className="mt-4 inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/[0.05] border border-black/[0.06] text-[10px] tracking-widest text-black/40 uppercase">
            Experience
          </div>
          <h2 className="mt-5 text-4xl md:text-5xl font-light tracking-tight leading-[1.05]">
            From your knowledge to an<span className="block" />AI assistant.
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-3 items-stretch">
          {/* Left — 4 clickable step cards, equal height, no flex stretch */}
          <div className="flex flex-col gap-3">
            {STEPS.map((s, i) => (
              <button
                key={s.num}
                onClick={() => selectStep(i)}
                className="flex-1 text-left rounded-2xl border transition-all duration-200 p-6 group"
                style={{
                  background: active === i ? "rgba(0,0,0,0.04)" : "rgba(255,255,255,0.7)",
                  borderColor: active === i ? "rgba(0,0,0,0.12)" : "rgba(0,0,0,0.06)",
                  boxShadow: active === i
                    ? "0 1px 3px rgba(0,0,0,0.06)"
                    : "0 1px 2px rgba(0,0,0,0.03)",
                }}
              >
                <div className="flex gap-4 items-start">
                  <div
                    className="flex items-center justify-center w-8 h-8 rounded-lg text-xs font-light shrink-0 transition-colors duration-200"
                    style={{
                      background: active === i ? "rgba(0,0,0,0.08)" : "rgba(0,0,0,0.04)",
                      color: active === i ? "rgba(0,0,0,0.7)" : "rgba(0,0,0,0.35)",
                    }}
                  >
                    {s.num}
                  </div>
                  <div className="min-w-0">
                    <p
                      className="text-sm font-light transition-colors duration-200"
                      style={{ color: active === i ? "rgba(0,0,0,0.8)" : "rgba(0,0,0,0.5)" }}
                    >
                      {s.title}
                    </p>
                    <p className="text-xs mt-0.5" style={{ color: "rgba(0,0,0,0.28)" }}>{s.desc}</p>
                  </div>
                </div>
              </button>
            ))}
          </div>

          {/* Right — fixed-size code panel */}
          <div
            className="lg:col-span-2 rounded-2xl border border-black/[0.06] p-8 flex flex-col"
            style={{
              background: "rgba(255,255,255,0.7)",
              boxShadow: "0 1px 3px rgba(0,0,0,0.04)",
              minHeight: "360px",
            }}
          >
            {/* Header */}
            <div className="flex items-center justify-between mb-5 shrink-0">
              <div
                className="text-[10px] tracking-widest uppercase transition-all duration-200"
                style={{
                  opacity: visible ? 1 : 0,
                  filter: visible ? "blur(0px)" : "blur(4px)",
                  transition: "opacity 200ms ease, filter 200ms ease",
                  color: "rgba(0,0,0,0.3)",
                }}
              >
                {step.file}
              </div>
              <div className="flex gap-1.5">
                {[0, 1, 2].map(d => (
                  <div
                    key={d}
                    className="w-2 h-2 rounded-full transition-all duration-300"
                    style={{
                      background: d === active % 3 ? "rgba(0,0,0,0.25)" : "rgba(0,0,0,0.08)",
                    }}
                  />
                ))}
              </div>
            </div>

            {/* Code block — fixed height, content doesn't affect layout */}
            <div className="flex-1 rounded-xl p-6 overflow-hidden" style={{ background: "rgba(0,0,0,0.03)", border: "1px solid rgba(0,0,0,0.06)" }}>
              <div
                className="font-mono text-[12px] leading-6"
                style={{
                  opacity: visible ? 1 : 0,
                  filter: visible ? "blur(0px)" : "blur(6px)",
                  transform: visible ? "translateY(0)" : "translateY(6px)",
                  transition: "opacity 220ms cubic-bezier(0.16,1,0.3,1), filter 220ms cubic-bezier(0.16,1,0.3,1), transform 220ms cubic-bezier(0.16,1,0.3,1)",
                }}
              >
                {step.code.map((line, i) => (
                  <CodeLine key={i} line={line} />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
