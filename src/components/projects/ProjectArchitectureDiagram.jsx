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
          <span className="inline-flex items-center gap-2 px-3 py-1 border-[0.75px] border-[#B69A68]/55 text-[10px] uppercase tracking-[0.22em] text-[#C6AC7E] bg-[#191817]">
            <ShieldCheck className="w-3.5 h-3.5" />
            Conceptual System Workflow · Local-First
          </span>
          <span className="text-xs text-[#F5EFE5]/60">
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
                dark
                cornerSize={9}
                className="flex-1 bg-[#191817] p-5 sm:p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="font-editorial text-3xl font-light text-[#C6AC7E]">
                      {step.stage}
                    </span>
                    {idx < steps.length - 1 && (
                      <ArrowRight className="w-3.5 h-3.5 text-[#B69A68] hidden md:block" />
                    )}
                  </div>
                  <h3 className="font-editorial text-xl sm:text-2xl text-[#F5EFE5] leading-snug">
                    {step.title}
                  </h3>
                  <p className="mt-2.5 text-xs sm:text-[13px] text-[#F5EFE5]/70 leading-relaxed">
                    {step.detail}
                  </p>
                </div>
              </GoldCornerFrame>

              {idx < steps.length - 1 && (
                <div className="flex md:hidden justify-center py-2 text-[#B69A68]">
                  <ArrowDown className="w-4 h-4" />
                </div>
              )}
            </motion.div>
          ))}
        </div>

        {project.architectureCaption && (
          <p className="text-xs text-[#F5EFE5]/60 italic">{project.architectureCaption}</p>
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
        <GoldCornerFrame dark cornerSize={12} className="bg-[#191817] p-6 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-5 border-b border-[#B69A68]/25">
            <span className="label-micro text-[#C6AC7E]">
              Core Commercial Pipeline · React ⇄ FastAPI + WebSockets ⇄ PostgreSQL
            </span>
            <span className="text-[10px] uppercase tracking-[0.2em] text-[#F5EFE5]/60">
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
                className="p-4 bg-[#101010] border-[0.75px] border-[#B69A68]/45 flex flex-col justify-between"
              >
                <div className="flex items-center justify-between">
                  <span className="font-editorial text-2xl text-[#C6AC7E]">{node.code}</span>
                  {i < coreFlow.length - 1 && (
                    <ArrowRight className="w-3.5 h-3.5 text-[#B69A68]/70 hidden lg:block" />
                  )}
                </div>
                <div className="mt-3">
                  <p className="font-editorial text-xl text-[#F5EFE5] leading-snug">{node.name}</p>
                  <p className="mt-1 text-xs text-[#F5EFE5]/62">{node.sub}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </GoldCornerFrame>

        {/* Planned Downstream MSME Modules */}
        <div className="p-6 sm:p-8 bg-[#141312] border-[0.75px] border-dashed border-[#B69A68]/45">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-5 border-b border-[#B69A68]/20">
            <span className="label-micro text-[#B69A68]">
              Downstream Lifecycle Extensions
            </span>
            <span className="text-[10px] uppercase tracking-[0.2em] text-[#F5EFE5]/50">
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
                className="p-4 bg-[#191817]/70 border-[0.5px] border-[#B69A68]/30"
              >
                <span className="font-editorial text-2xl text-[#B69A68]/80">{node.code}</span>
                <p className="mt-2 font-editorial text-xl text-[#F5EFE5]/88">{node.name}</p>
                <p className="mt-1 text-xs text-[#F5EFE5]/55">{node.sub}</p>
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
        <GoldCornerFrame dark cornerSize={14} className="bg-[#191817] p-6 sm:p-9">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-5 border-b border-[#B69A68]/25 mb-7">
            <span className="label-micro text-[#C6AC7E]">
              Verified Repository Architecture · Frontend ⇄ Backend ⇄ Database &amp; AI
            </span>
            <span className="text-[10px] uppercase tracking-[0.2em] text-[#F5EFE5]/60">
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
              className="lg:col-span-3 bg-[#E9DFD0] text-[#101010] p-5 border-[0.75px] border-[#B69A68]/65 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <Globe className="w-4 h-4 text-[#B69A68]" />
                  <span className="text-[9.5px] uppercase tracking-[0.2em] text-[#4B4035]">
                    Client
                  </span>
                </div>
                <h3 className="font-editorial text-2xl font-medium">React 18 + Vite</h3>
                <ul className="mt-3 space-y-1.5 text-xs text-[#4B4035]">
                  <li>• Tailwind CSS &amp; Recharts</li>
                  <li>• 6-Stage Kanban Drive Tracker</li>
                  <li>• Web Speech Dictation</li>
                  <li>• Local MediaPipe Camera Framing</li>
                </ul>
              </div>
              <p className="mt-4 pt-3 border-t border-[#B69A68]/35 text-[10px] uppercase tracking-[0.18em] text-[#4B4035]">
                Browser Layer
              </p>
            </motion.div>

            {/* Connector 1 */}
            <div className="lg:col-span-1 flex lg:flex-col items-center justify-center gap-1.5 text-[#C6AC7E] py-1">
              <span className="text-[9px] uppercase tracking-[0.18em] text-center text-[#C6AC7E]/80">
                HTTPS
              </span>
              <ArrowRight className="w-4 h-4 hidden lg:block" />
              <ArrowDown className="w-4 h-4 lg:hidden" />
              <span className="text-[9px] uppercase tracking-[0.16em] text-center text-[#F5EFE5]/50">
                JWT
              </span>
            </div>

            {/* Backend Layer */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: 0.08, ease: EASE }}
              className="lg:col-span-3 bg-[#101010] text-[#F5EFE5] p-5 border-[0.75px] border-[#C6AC7E]/60 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <Server className="w-4 h-4 text-[#C6AC7E]" />
                  <span className="text-[9.5px] uppercase tracking-[0.2em] text-[#C6AC7E]">
                    API + RAG
                  </span>
                </div>
                <h3 className="font-editorial text-2xl font-light">Node.js + Express</h3>
                <ul className="mt-3 space-y-1.5 text-xs text-[#F5EFE5]/75">
                  <li>• httpOnly JWT Auth &amp; RBAC</li>
                  <li>• Multer &amp; Zod Validation</li>
                  <li>• Admin AuditLog Moderation</li>
                  <li>• Centralized AI &amp; RAG Services</li>
                </ul>
              </div>
              <p className="mt-4 pt-3 border-t border-[#B69A68]/25 text-[10px] uppercase tracking-[0.18em] text-[#B69A68]">
                Orchestration Layer
              </p>
            </motion.div>

            {/* Connector 2 */}
            <div className="lg:col-span-1 flex lg:flex-col items-center justify-center gap-1.5 text-[#C6AC7E] py-1">
              <span className="text-[9px] uppercase tracking-[0.18em] text-center text-[#C6AC7E]/80">
                TLS
              </span>
              <ArrowRight className="w-4 h-4 hidden lg:block" />
              <ArrowDown className="w-4 h-4 lg:hidden" />
              <span className="text-[9px] uppercase tracking-[0.16em] text-center text-[#F5EFE5]/50">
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
              <div className="flex-1 bg-[#101010] p-4 border-[0.75px] border-[#B69A68]/45">
                <div className="flex items-center gap-2 mb-2">
                  <Database className="w-3.5 h-3.5 text-[#C6AC7E]" />
                  <span className="text-[10px] uppercase tracking-[0.2em] text-[#C6AC7E]">
                    MongoDB Atlas
                  </span>
                </div>
                <p className="text-xs text-[#F5EFE5]/75 leading-relaxed">
                  Core placement records, verified experiences, and vector embeddings via Mongoose TLS SRV.
                </p>
              </div>

              <div className="flex-1 bg-[#101010] p-4 border-[0.75px] border-[#B69A68]/45">
                <div className="flex items-center gap-2 mb-2">
                  <Cpu className="w-3.5 h-3.5 text-[#C6AC7E]" />
                  <span className="text-[10px] uppercase tracking-[0.2em] text-[#C6AC7E]">
                    Google Gemini API
                  </span>
                </div>
                <p className="text-xs text-[#F5EFE5]/75 leading-relaxed">
                  LLM inference and embeddings powering grounded resume analysis and adaptive mock interviews.
                </p>
              </div>
            </motion.div>
          </div>
        </GoldCornerFrame>

        {project.architectureCaption && (
          <p className="text-xs text-[#F5EFE5]/60 italic">{project.architectureCaption}</p>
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
        <GoldCornerFrame dark cornerSize={14} className="bg-[#191817] p-6 sm:p-9">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-5 border-b border-[#B69A68]/25 mb-7">
            <span className="label-micro text-[#C6AC7E]">
              Multi-Agent Financial Intelligence Concept · 6 Connected Modules
            </span>
            <span className="text-[10px] uppercase tracking-[0.2em] text-[#F5EFE5]/55">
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
                  className={`p-5 border-[0.75px] flex flex-col justify-between ${
                    isCore
                      ? 'bg-[#101010] border-[#C6AC7E]/65'
                      : 'bg-[#141312] border-dashed border-[#B69A68]/40'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span className="font-editorial text-2xl text-[#C6AC7E]">{mod.code}</span>
                      <span
                        className={`px-2 py-0.5 text-[9.5px] uppercase tracking-[0.18em] border-[0.5px] ${
                          isCore
                            ? 'border-[#C6AC7E]/60 text-[#C6AC7E]'
                            : 'border-[#B69A68]/35 text-[#F5EFE5]/55'
                        }`}
                      >
                        {mod.status}
                      </span>
                    </div>
                    <h3 className="font-editorial text-2xl text-[#F5EFE5] leading-snug">
                      {mod.name}
                    </h3>
                    <p className="mt-2 text-xs text-[#F5EFE5]/68 leading-relaxed">{mod.detail}</p>
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Converging Hairline Connector into Unified Decision Support */}
          <div className="my-5 flex flex-col items-center">
            <div className="w-[0.75px] h-7 bg-[#B69A68]/60" />
            <DiamondSparkle className="w-3 h-3 text-[#C6AC7E] my-1" />
            <div className="w-[0.75px] h-5 bg-[#B69A68]/60" />
          </div>

          <div className="bg-[#E9DFD0] text-[#101010] p-6 border-[0.75px] border-[#B69A68] text-center max-w-2xl mx-auto">
            <p className="label-micro text-[#B69A68]">Decision-Support Layer</p>
            <h3 className="mt-1.5 font-editorial text-2xl sm:text-3xl font-normal">
              Unified NBFC Risk &amp; Financial Intelligence Brief
            </h3>
            <p className="mt-2 text-xs sm:text-sm text-[#4B4035] leading-relaxed">
              Synthesizes multi-agent signals into structured decision support for human NBFC analysts and credit teams.
            </p>
          </div>
        </GoldCornerFrame>

        {project.architectureCaption && (
          <p className="text-xs text-[#F5EFE5]/60 italic">{project.architectureCaption}</p>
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
                dark={false}
                cornerSize={10}
                className={`flex-1 p-6 sm:p-7 flex flex-col justify-between ${
                  idx === 1
                    ? 'bg-[#101010] text-[#F5EFE5]'
                    : 'bg-[#E3D6C4]/85 text-[#101010]'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="font-editorial text-4xl font-light text-[#B69A68]">
                      {step.stage}
                    </span>
                    {idx < steps.length - 1 && (
                      <ArrowRight className="w-4 h-4 text-[#B69A68] hidden md:block" />
                    )}
                  </div>
                  <h3 className="font-editorial text-2xl font-normal leading-snug">
                    {step.title}
                  </h3>
                  <p
                    className={`mt-2.5 text-sm leading-relaxed ${
                      idx === 1 ? 'text-[#F5EFE5]/75' : 'text-[#4B4035]'
                    }`}
                  >
                    {step.detail}
                  </p>
                </div>
              </GoldCornerFrame>
            </motion.div>
          ))}
        </div>
        {project.architectureCaption && (
          <p className="text-xs text-[#4B4035]/80 italic">{project.architectureCaption}</p>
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
        {project.architectureSteps.map((step) => (
          <GoldCornerFrame
            key={step.stage}
            dark={dark}
            cornerSize={10}
            className={`p-6 ${dark ? 'bg-[#191817] text-[#F5EFE5]' : 'bg-[#E3D6C4] text-[#101010]'}`}
          >
            <span className="font-editorial text-3xl text-[#C6AC7E]">{step.stage}</span>
            <h3 className="mt-2 font-editorial text-2xl">{step.title}</h3>
            <p className={`mt-2 text-sm leading-relaxed ${dark ? 'text-[#F5EFE5]/72' : 'text-[#4B4035]'}`}>
              {step.detail}
            </p>
          </GoldCornerFrame>
        ))}
      </div>
    );
  }

  return (
    <div className="p-7 border-[0.75px] border-dashed border-[#B69A68]/45 bg-[#191817]/70 text-center">
      <p className="label-micro text-[#C6AC7E]">Configurable Architecture Diagram</p>
      <p className="mt-2 text-xs sm:text-sm text-[#F5EFE5]/65 max-w-lg mx-auto leading-relaxed">
        Add verified <code className="text-[#C6AC7E]">architectureSteps</code> for {project.title} inside{' '}
        <code className="text-[#C6AC7E]">src/data/projects.js</code> to render its technical workflow diagram here.
      </p>
    </div>
  );
}
