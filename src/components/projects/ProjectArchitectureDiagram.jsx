import { motion } from 'framer-motion';
import { ArrowRight, ArrowDown, ShieldCheck, Cpu, Database, Globe, Server } from 'lucide-react';
import { DiamondSparkle, GoldCornerFrame } from '../ui/EditorialPrimitives';

const EASE = [0.22, 1, 0.36, 1];

export default function ProjectArchitectureDiagram({ project, dark = true }) {
  const kind = project.architectureKind;

  /* -----------------------------------------------------------------------
     01 — ACCESSAI: Conceptual 4-Step Reading Adaptation Workflow
     ----------------------------------------------------------------------- */
  if (kind === 'accessai-workflow') {
    const steps = project.architectureSteps || [];
    return (
      <div className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-[4px] border border-[#D8BD83]/60 text-xs uppercase tracking-[0.22em] text-[#F0DDA7] surface-espresso">
            <ShieldCheck className="w-3.5 h-3.5" />
            Conceptual System Workflow · Local-First
          </span>
          <span className="text-xs text-[#CDBFA9]">
            IndexedDB &amp; Browser Storage — No Cloud Tracking
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 items-stretch">
          {steps.map((step, idx) => (
            <motion.div
              key={step.stage}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: idx * 0.08, ease: EASE }}
              className="relative flex flex-col"
            >
              <GoldCornerFrame
                showCorners
                cornerSize={9}
                className={`flex-1 ${idx % 2 === 0 ? 'surface-espresso' : 'surface-charcoal-bronze'} p-5 sm:p-6 flex flex-col justify-between`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="font-editorial text-3xl font-light text-gold-metallic">
                      {step.stage}
                    </span>
                    {idx < steps.length - 1 && (
                      <ArrowRight className="w-3.5 h-3.5 text-[#F0DDA7] hidden md:block" />
                    )}
                  </div>
                  <h3 className="font-editorial text-xl sm:text-2xl text-[#F4EBD9] leading-snug">
                    {step.title}
                  </h3>
                  <p className="mt-2.5 text-xs sm:text-[13px] text-[#CDBFA9] leading-relaxed">
                    {step.detail}
                  </p>
                </div>
              </GoldCornerFrame>

              {idx < steps.length - 1 && (
                <div className="flex md:hidden justify-center py-2 text-[#F0DDA7]">
                  <ArrowDown className="w-4 h-4" />
                </div>
              )}
            </motion.div>
          ))}
        </div>

        {project.architectureCaption && (
          <p className="text-xs text-[#CDBFA9] italic">{project.architectureCaption}</p>
        )}
      </div>
    );
  }

  /* -----------------------------------------------------------------------
     02 — DEALFLOW360: Structured B2B Commercial Workflow Illustration
     ----------------------------------------------------------------------- */
  if (kind === 'dealflow-workflow') {
    const coreFlow = [
      { code: '01', name: 'Quotation Management', sub: 'Structured pricing & line items' },
      { code: '02', name: 'Deal Negotiation', sub: 'Revisions & commercial terms' },
      { code: '03', name: 'Pricing & Discounts', sub: 'Governed margin controls' },
      { code: '04', name: 'Approval Workflows', sub: 'JWT / RBAC sign-off gates' },
    ];
    const plannedFlow = [
      { code: '05', name: 'Inventory & Fulfilment', sub: 'Planned order execution' },
      { code: '06', name: 'Billing & Collections', sub: 'Planned invoicing & receivables' },
      { code: '07', name: 'Deal-Health Monitoring', sub: 'Planned MSME risk signals' },
    ];

    return (
      <div className="space-y-8">
        {/* Core Implemented Commercial Engine */}
        <GoldCornerFrame showCorners cornerSize={12} className="surface-espresso p-6 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-5 border-b border-[#D8BD83]/45">
            <span className="label-micro text-[#E4C77E]">
              Core Commercial Pipeline · React ⇄ FastAPI + WebSockets ⇄ PostgreSQL
            </span>
            <span className="text-xs uppercase tracking-[0.2em] text-[#E8D9B8]">
              Implemented Focus
            </span>
          </div>

          <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {coreFlow.map((node, i) => (
              <motion.div
                key={node.code}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: i * 0.07, ease: EASE }}
                className="p-4 rounded-[6px] surface-obsidian-luxury border border-[#D8BD83]/55 flex flex-col justify-between"
              >
                <div className="flex items-center justify-between">
                  <span className="font-editorial text-2xl text-gold-metallic">{node.code}</span>
                  {i < coreFlow.length - 1 && (
                    <ArrowRight className="w-3.5 h-3.5 text-[#E4C77E] hidden lg:block" />
                  )}
                </div>
                <div className="mt-3">
                  <p className="font-editorial text-xl text-[#F4EBD9] leading-snug">{node.name}</p>
                  <p className="mt-1 text-xs text-[#CDBFA9]">{node.sub}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </GoldCornerFrame>

        {/* Planned Downstream MSME Modules */}
        <div className="p-6 sm:p-8 rounded-[6px] surface-obsidian-luxury border border-dashed border-[#D8BD83]/60">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-5 border-b border-[#D8BD83]/40">
            <span className="label-micro text-[#E4C77E]">
              Downstream Lifecycle Extensions
            </span>
            <span className="text-xs uppercase tracking-[0.2em] text-[#CDBFA9]">
              Proposed / Planned Modules
            </span>
          </div>

          <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
            {plannedFlow.map((node, i) => (
              <motion.div
                key={node.code}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: i * 0.07, ease: EASE }}
                className="p-4 rounded-[6px] surface-charcoal-bronze border border-[#D8BD83]/45"
              >
                <span className="font-editorial text-2xl text-[#E4C77E]">{node.code}</span>
                <p className="mt-2 font-editorial text-xl text-[#F4EBD9]">{node.name}</p>
                <p className="mt-1 text-xs text-[#CDBFA9]">{node.sub}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  /* -----------------------------------------------------------------------
     03 — ASCENDRA: Verified Full-Stack + RAG + MediaPipe Topology
     ----------------------------------------------------------------------- */
  if (kind === 'ascendra-verified') {
    return (
      <div className="space-y-6">
        <GoldCornerFrame showCorners cornerSize={14} className="surface-espresso p-6 sm:p-9">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-5 border-b border-[#D8BD83]/45 mb-7">
            <span className="label-micro text-[#E4C77E]">
              Verified Repository Architecture · Frontend ⇄ Backend ⇄ Database &amp; AI
            </span>
            <span className="text-xs uppercase tracking-[0.2em] text-[#E8D9B8]">
              Inspected from GitHub
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-11 gap-5 items-stretch">
            {/* Client Layer */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, ease: EASE }}
              className="lg:col-span-3 rounded-[6px] surface-charcoal-bronze text-[#F4EBD9] p-5 border border-[#D8BD83]/50 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <Globe className="w-4 h-4 text-[#F0DDA7]" />
                  <span className="text-xs uppercase tracking-[0.2em] text-[#E4C77E]">
                    Client
                  </span>
                </div>
                <h3 className="font-editorial text-2xl font-medium text-[#F4EBD9]">React 18 + Vite</h3>
                <ul className="mt-3 space-y-1.5 text-xs text-[#CDBFA9]">
                  <li>• Tailwind CSS &amp; Recharts</li>
                  <li>• 6-Stage Kanban Drive Tracker</li>
                  <li>• Web Speech Dictation</li>
                  <li>• Local MediaPipe Camera Framing</li>
                </ul>
              </div>
              <p className="mt-4 pt-3 border-t border-[#D8BD83]/40 text-xs uppercase tracking-[0.18em] text-[#E4C77E]">
                Browser Layer
              </p>
            </motion.div>

            {/* Connector 1 */}
            <div className="lg:col-span-1 flex lg:flex-col items-center justify-center gap-1.5 text-[#F0DDA7] py-1">
              <span className="text-xs uppercase tracking-[0.18em] text-center text-[#E4C77E]">
                HTTPS
              </span>
              <ArrowRight className="w-4 h-4 hidden lg:block" />
              <ArrowDown className="w-4 h-4 lg:hidden" />
              <span className="text-xs uppercase tracking-[0.16em] text-center text-[#CDBFA9]">
                JWT
              </span>
            </div>

            {/* Backend Layer */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: 0.08, ease: EASE }}
              className="lg:col-span-3 rounded-[6px] surface-burgundy-bronze text-[#F4EBD9] p-5 border border-[#E4C77E]/65 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <Server className="w-4 h-4 text-[#F0DDA7]" />
                  <span className="text-xs uppercase tracking-[0.2em] text-[#F0DDA7]">
                    API + RAG
                  </span>
                </div>
                <h3 className="font-editorial text-2xl font-light text-[#F4EBD9]">Node.js + Express</h3>
                <ul className="mt-3 space-y-1.5 text-xs text-[#E8D9B8]/90">
                  <li>• httpOnly JWT Auth &amp; RBAC</li>
                  <li>• Multer &amp; Zod Validation</li>
                  <li>• Admin AuditLog Moderation</li>
                  <li>• Centralized AI &amp; RAG Services</li>
                </ul>
              </div>
              <p className="mt-4 pt-3 border-t border-[#D8BD83]/40 text-xs uppercase tracking-[0.18em] text-[#F0DDA7]">
                Orchestration Layer
              </p>
            </motion.div>

            {/* Connector 2 */}
            <div className="lg:col-span-1 flex lg:flex-col items-center justify-center gap-1.5 text-[#F0DDA7] py-1">
              <span className="text-xs uppercase tracking-[0.18em] text-center text-[#E4C77E]">
                TLS
              </span>
              <ArrowRight className="w-4 h-4 hidden lg:block" />
              <ArrowDown className="w-4 h-4 lg:hidden" />
              <span className="text-xs uppercase tracking-[0.16em] text-center text-[#CDBFA9]">
                RAG
              </span>
            </div>

            {/* Data & AI Layer */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: 0.16, ease: EASE }}
              className="lg:col-span-3 flex flex-col gap-4"
            >
              <div className="flex-1 rounded-[6px] surface-obsidian-luxury p-4 border border-[#D8BD83]/55">
                <div className="flex items-center gap-2 mb-2">
                  <Database className="w-3.5 h-3.5 text-[#F0DDA7]" />
                  <span className="text-xs uppercase tracking-[0.2em] text-[#F0DDA7]">
                    MongoDB Atlas
                  </span>
                </div>
                <p className="text-xs text-[#CDBFA9] leading-relaxed">
                  Core placement records, verified experiences, and vector embeddings via Mongoose TLS SRV.
                </p>
              </div>

              <div className="flex-1 rounded-[6px] surface-obsidian-luxury p-4 border border-[#D8BD83]/55">
                <div className="flex items-center gap-2 mb-2">
                  <Cpu className="w-3.5 h-3.5 text-[#F0DDA7]" />
                  <span className="text-xs uppercase tracking-[0.2em] text-[#F0DDA7]">
                    Google Gemini API
                  </span>
                </div>
                <p className="text-xs text-[#CDBFA9] leading-relaxed">
                  LLM inference and embeddings powering grounded resume analysis and adaptive mock interviews.
                </p>
              </div>
            </motion.div>
          </div>
        </GoldCornerFrame>

        {project.architectureCaption && (
          <p className="text-xs text-[#C9BBA8] italic">{project.architectureCaption}</p>
        )}
      </div>
    );
  }

  /* -----------------------------------------------------------------------
     04 — FINSIGHT AI: Multi-Agent Connected NBFC Module Architecture
     ----------------------------------------------------------------------- */
  if (kind === 'finsight-multiagent') {
    const modules = project.agentModules || [];
    return (
      <div className="space-y-6">
        <GoldCornerFrame showCorners cornerSize={14} className="surface-smoky-bronze p-6 sm:p-9">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-5 border-b border-[#D8BD83]/45 mb-7">
            <span className="label-micro text-[#E4C77E]">
              Multi-Agent Financial Intelligence Concept · 6 Connected Modules
            </span>
            <span className="text-xs uppercase tracking-[0.2em] text-[#E8D9B8]">
              Conceptual Architecture
            </span>
          </div>

          {/* 6 Connected Specialist Modules */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {modules.map((mod, idx) => {
              const isCore = mod.status === 'Core Focus';
              return (
                <motion.div
                  key={mod.id}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.5, delay: idx * 0.06, ease: EASE }}
                  className={`p-5 rounded-[6px] border flex flex-col justify-between ${
                    isCore
                      ? 'surface-burgundy-bronze border-[#E4C77E]/65'
                      : 'surface-obsidian-luxury border-dashed border-[#D8BD83]/50'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span className="font-editorial text-2xl text-gold-metallic">{mod.code}</span>
                      <span
                        className={`px-2 py-0.5 rounded-[3px] text-xs uppercase tracking-[0.18em] border ${
                          isCore
                            ? 'badge-champagne'
                            : 'border-[#D8BD83]/45 text-[#CDBFA9]'
                        }`}
                      >
                        {mod.status}
                      </span>
                    </div>
                    <h3 className="font-editorial text-2xl text-[#F4EBD9] leading-snug">
                      {mod.name}
                    </h3>
                    <p className="mt-2 text-xs text-[#E8D9B8]/90 leading-relaxed">{mod.detail}</p>
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Converging Hairline Connector into Unified Decision Support */}
          <div className="my-5 flex flex-col items-center">
            <div className="w-[1px] h-7 bg-[#E4C77E]/65" />
            <DiamondSparkle className="w-3 h-3 text-[#F0DDA7] my-1" />
            <div className="w-[1px] h-5 bg-[#E4C77E]/65" />
          </div>

          <div className="rounded-[6px] surface-obsidian-luxury text-[#F4EBD9] p-6 border border-[#E4C77E]/65 text-center max-w-2xl mx-auto">
            <p className="label-micro text-[#E4C77E]">Decision-Support Layer</p>
            <h3 className="mt-1.5 font-editorial text-2xl sm:text-3xl font-normal text-[#F4EBD9]">
              Unified NBFC Risk &amp; Financial Intelligence Brief
            </h3>
            <p className="mt-2 text-xs sm:text-sm text-[#CDBFA9] leading-relaxed">
              Synthesizes multi-agent signals into structured decision support for human NBFC analysts and credit teams.
            </p>
          </div>
        </GoldCornerFrame>

        {project.architectureCaption && (
          <p className="text-xs text-[#C9BBA8] italic">{project.architectureCaption}</p>
        )}
      </div>
    );
  }

  /* -----------------------------------------------------------------------
     06 — PAWTOPIA: Warm Editorial 3-Layer MERN Architecture
     ----------------------------------------------------------------------- */
  if (kind === 'pawtopia-mern') {
    const steps = project.architectureSteps || [];
    return (
      <div className="space-y-5">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 items-stretch">
          {steps.map((step, idx) => (
            <motion.div
              key={step.stage}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: idx * 0.08, ease: EASE }}
              className="flex flex-col"
            >
              <GoldCornerFrame
                showCorners
                cornerSize={10}
                className={`flex-1 p-6 sm:p-7 flex flex-col justify-between ${
                  idx === 1
                    ? 'surface-burgundy-bronze text-[#F4EBD9]'
                    : 'surface-espresso text-[#F4EBD9]'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="font-editorial text-4xl font-light text-gold-metallic">
                      {step.stage}
                    </span>
                    {idx < steps.length - 1 && (
                      <ArrowRight className="w-4 h-4 text-[#F0DDA7] hidden md:block" />
                    )}
                  </div>
                  <h3 className="font-editorial text-2xl font-normal text-[#F4EBD9] leading-snug">
                    {step.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#E8D9B8]/90">
                    {step.detail}
                  </p>
                </div>
              </GoldCornerFrame>
            </motion.div>
          ))}
        </div>
        {project.architectureCaption && (
          <p className="text-xs text-[#C9BBA8] italic">{project.architectureCaption}</p>
        )}
      </div>
    );
  }

  /* -----------------------------------------------------------------------
     05 — SENTINEL AI (or generic editable workflow)
     ----------------------------------------------------------------------- */
  if (project.architectureSteps?.length > 0) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {project.architectureSteps.map((step, idx) => (
          <GoldCornerFrame
            key={step.stage}
            showCorners
            cornerSize={10}
            className={`p-6 ${idx % 2 === 0 ? 'surface-espresso' : 'surface-charcoal-bronze'} text-[#F4EBD9]`}
          >
            <span className="font-editorial text-3xl text-gold-metallic">{step.stage}</span>
            <h3 className="mt-2 font-editorial text-2xl text-[#F4EBD9]">{step.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-[#CDBFA9]">
              {step.detail}
            </p>
          </GoldCornerFrame>
        ))}
      </div>
    );
  }

  return (
    <div className="p-7 rounded-[6px] border border-dashed border-[#D8BD83]/60 surface-charcoal-bronze text-center">
      <p className="label-micro text-[#E4C77E]">Configurable Architecture Diagram</p>
      <p className="mt-2 text-xs sm:text-sm text-[#CDBFA9] max-w-lg mx-auto leading-relaxed">
        Add verified <code className="text-[#F0DDA7]">architectureSteps</code> for {project.title} inside{' '}
        <code className="text-[#F0DDA7]">src/data/projects.js</code> to render its technical workflow diagram here.
      </p>
    </div>
  );
}
