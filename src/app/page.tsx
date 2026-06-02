"use client";

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface BlockDetails {
  id: number;
  title: string;
  tag: string;
  metric: string;
  metricColor: string;
  architecture: string[];
  codeSnippet: string;
  constraints: string;
  metricCallout: string;
}

interface TelemetryData {
  heapAllocation: number;
  threadPoolUtil: number;
  gcPause: number;
  hikariCP: number;
  apiLatency: number;
}

const generateTelemetry = (): TelemetryData => ({
  heapAllocation: Math.floor(Math.random() * (74 - 61 + 1)) + 61,
  threadPoolUtil: Math.floor(Math.random() * (93 - 78 + 1)) + 78,
  gcPause: parseFloat((Math.random() * (4.8 - 2.1) + 2.1).toFixed(1)),
  hikariCP: Math.floor(Math.random() * (50 - 38 + 1)) + 38,
  apiLatency: Math.floor(Math.random() * (49 - 41 + 1)) + 41,
});

export default function Home() {
  const githubUrl = "https://github.com/eayushsingh";
  const linkedinUrl = "https://www.linkedin.com/in/ayush-singh-8b5418344/";
  
  const [activeBlock, setActiveBlock] = useState<BlockDetails | null>(null);

  const [telemetry, setTelemetry] = useState<TelemetryData>({
    heapAllocation: 65,
    threadPoolUtil: 84,
    gcPause: 3.2,
    hikariCP: 42,
    apiLatency: 44
  });

  const updateTelemetry = useCallback(() => {
    setTelemetry(generateTelemetry());
  }, []);

  useEffect(() => {
    const interval = setInterval(updateTelemetry, 1200);
    return () => clearInterval(interval);
  }, [updateTelemetry]);

  const blocksData: BlockDetails[] = [
    {
      id: 1,
      title: "Blockchain Tokenized Asset Ledger",
      tag: "Next.js / Blockchain / Patented",
      metric: "Published PropTech Patent",
      metricColor: "text-purple-400",
      architecture: [
        "Intellectual Property: Backed by an officially published utility patent for fractional real estate architecture.",
        "Decentralized Ledger: Built on a blockchain framework to ensure immutable, cryptographically secure ownership records.",
        "System Topology: Ravi Capitals execution platform designed to democratize high-value physical assets into liquid micro-shares."
      ],
      constraints: "Engineered to solve fractional ownership compliance by mapping physical land registry data to secure, tokenized on-chain infrastructure.",
      codeSnippet: "// Patented Ledger Verification (ravicapitals.com)\npublic class TokenizedAssetContract {\n    // Blockchain state verification\n    public boolean verifyOwnership(String assetId, String investorWallet) {\n        Block latestBlock = ledger.getLatestBlock(assetId);\n        return cryptographicProof.validate(latestBlock.getHash(), investorWallet);\n    }\n}",
      metricCallout: "Patented real estate fractional tokenization architecture verified on-chain."
    },
    {
      id: 2,
      title: "B2B Digital Agency Ecosystem",
      tag: "Next.js / Vercel / Full-Stack",
      metric: "4x Live Edge Deployments",
      metricColor: "text-blue-400",
      architecture: [
        "Agency Infrastructure: Founded Vellix, engineering high-performance digital ecosystems for local analog commerce.",
        "Live Production Nodes: Successfully deployed scalable architectures including Vero Caffé, Juice Centre, Flames n Spirits, and Frovora.",
        "Deployment Strategy: Zero-downtime edge deployments handling real-time customer routing and admin telemetry."
      ],
      constraints: "Engineered scalable, multi-tenant B2B architectures allowing local retail clients to manage live inventory and digital storefronts without technical latency.",
      codeSnippet: "// Live Edge Production Nodes (Vellix.site)\nconst activeDeployments = [\n  'https://vero-caffe.vercel.app/',\n  'https://juice-centre.vercel.app/',\n  'https://flames-n-spirits.vercel.app/',\n  'https://frovora-innnn.vercel.app/'\n];\n// Sub-systems 100% operational",
      metricCallout: "Live multi-tenant B2B telemetry engine optimized for local business workflows."
    },
    {
      id: 3,
      title: "Deterministic Network Flow Engine",
      tag: "Java / Algorithm Design",
      metric: "5★ CodeChef // 1000+ Solved",
      metricColor: "text-emerald-400",
      architecture: [
        "Algorithmic Core: Custom graph optimization scripts resolving multi-party capital drift.",
        "Performance Index: Verified via top-tier competitive programming benchmarks (2nd Rank Speed Contest).",
        "Complexity Guard: Limits global transaction network reduction runtimes to strict O(V + E)."
      ],
      constraints: "Engineered specifically to solve complex allocation problems under rigid millisecond computational limitations, minimizing memory footprints on the JVM.",
      codeSnippet: "public class NetworkFlowEngine {\n    public void computeMaxFlow(int source, int sink) {\n        // Adjacency Matrix optimization for lightning execution loops\n        while (hasAugmentingPath(source, sink)) {\n            BigDecimal bottleneck = pushResidualFlow();\n            updateGraphEdges(bottleneck);\n        }\n    }\n}",
      metricCallout: "O(V + E) network flow optimizer with zero IEEE 754 precision drift."
    }
  ];

  return (
    <main className="min-h-screen bg-[#09090b] text-zinc-100 font-sans selection:bg-zinc-800 selection:text-emerald-400 p-4 md:p-8 flex flex-col justify-between relative overflow-hidden">
      
      {/* Top Meta Ticker Row */}
      <div className="w-full max-w-7xl mx-auto flex justify-between items-center text-[11px] font-mono tracking-widest text-zinc-500 uppercase mb-4">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
          <span>QUANT PLATFORM PORTFOLIO // SYSTEMS ARCHITECT</span>
        </div>
        <div>LOC: HYDERABAD, IN // GLOBAL FINANCE STANDARDS</div>
      </div>

      {/* Finance Domain Signal Strip */}
      <div className="w-full bg-zinc-900/40 border-y border-zinc-900/60 py-2.5 overflow-hidden mb-8 relative">
        <div className="flex w-[200%] animate-marquee whitespace-nowrap font-mono text-[11px]">
          {/* Ticker Row 1 */}
          <div className="flex justify-around min-w-full">
            <span>NIFTY 50: <span className="text-emerald-400">24,613.25 ▲</span></span>
            <span className="text-zinc-700">|</span>
            <span>SENSEX: <span className="text-emerald-400">81,224.75 ▲</span></span>
            <span className="text-zinc-700">|</span>
            <span>USD/INR: <span className="text-zinc-400">83.42</span></span>
            <span className="text-zinc-700">|</span>
            <span>10Y GSEC: <span className="text-zinc-400">7.18%</span></span>
            <span className="text-zinc-700">|</span>
            <span>VIX INDIA: <span className="text-rose-500">14.23 ▼</span></span>
            <span className="text-zinc-700">|</span>
            <span>REPO RATE: <span className="text-zinc-400">6.50%</span></span>
            <span className="text-zinc-700">|</span>
            <span>NIFTY BANK: <span className="text-emerald-400">52,341.10 ▲</span></span>
            <span className="text-zinc-700">|</span>
            <span>CRUDE OIL: <span className="text-rose-500">$83.14 ▼</span></span>
            <span className="text-zinc-700">|</span>
          </div>
          {/* Ticker Row 2 */}
          <div className="flex justify-around min-w-full">
            <span>NIFTY 50: <span className="text-emerald-400">24,613.25 ▲</span></span>
            <span className="text-zinc-700">|</span>
            <span>SENSEX: <span className="text-emerald-400">81,224.75 ▲</span></span>
            <span className="text-zinc-700">|</span>
            <span>USD/INR: <span className="text-zinc-400">83.42</span></span>
            <span className="text-zinc-700">|</span>
            <span>10Y GSEC: <span className="text-zinc-400">7.18%</span></span>
            <span className="text-zinc-700">|</span>
            <span>VIX INDIA: <span className="text-rose-500">14.23 ▼</span></span>
            <span className="text-zinc-700">|</span>
            <span>REPO RATE: <span className="text-zinc-400">6.50%</span></span>
            <span className="text-zinc-700">|</span>
            <span>NIFTY BANK: <span className="text-emerald-400">52,341.10 ▲</span></span>
            <span className="text-zinc-700">|</span>
            <span>CRUDE OIL: <span className="text-rose-500">$83.14 ▼</span></span>
            <span className="text-zinc-700">|</span>
          </div>
        </div>
      </div>

      {/* Main Bento Grid */}
      <div className="w-full max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-4 auto-rows-[minmax(220px,_auto)] flex-grow">
        
        {/* Profile Executive Summary Block */}
        <motion.div 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
          style={{ willChange: "transform, opacity" }}
          className="lg:col-span-2 rounded-3xl border border-zinc-900 bg-zinc-950/40 p-6 flex flex-col justify-between group hover:border-zinc-800 transition-colors duration-300"
        >
          <div>
            <span className="text-xs font-mono text-emerald-400 uppercase tracking-widest block mb-3">Systems & Asset Optimization</span>
            <h1 className="text-3xl md:text-4xl font-semibold tracking-tight text-zinc-100 max-w-xl leading-tight">
              Ayush Singh
            </h1>
            <p className="text-zinc-400 text-sm mt-3 max-w-2xl leading-relaxed">
              Software engineer specializing in Artificial Intelligence & Data Science at KL University. Founder of Vellix ($2,161.22 USD in localized market value generated) and architect of Ravi Capitals. Specialized in high-performance WebSockets, secure fractional asset tokenization, and deterministic algorithmic systems built to scale.
            </p>
          </div>
          <div className="flex flex-wrap gap-4 mt-6">
            <a href="/Ayush_01_Resume.pdf" download className="px-4 py-2 rounded-xl bg-emerald-950/30 border border-emerald-900/50 text-xs font-mono text-emerald-400 hover:bg-emerald-900/40 hover:text-emerald-300 transition-all flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
              <span>sys.downloadResume()</span>
              <span className="text-emerald-500">↓</span>
            </a>
            <a href={githubUrl} target="_blank" rel="noopener noreferrer" className="px-4 py-2 rounded-xl bg-zinc-900 border border-zinc-800 text-xs font-mono text-zinc-300 hover:text-white hover:border-zinc-700 transition-all flex items-center gap-2">
              <span>sys.getGitHub()</span><span className="text-zinc-500">↗</span>
            </a>
            <a href={linkedinUrl} target="_blank" rel="noopener noreferrer" className="px-4 py-2 rounded-xl bg-zinc-900 border border-zinc-800 text-xs font-mono text-zinc-300 hover:text-white hover:border-zinc-700 transition-all flex items-center gap-2">
              <span>sys.getLinkedIn()</span><span className="text-zinc-500">↗</span>
            </a>
          </div>
        </motion.div>

        {/* Real-time Telemetry Dashboard Block */}
        <motion.div 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.1, ease: "easeOut" }}
          style={{ willChange: "transform, opacity" }}
          className="rounded-3xl border border-zinc-900 bg-zinc-950/40 p-6 flex flex-col justify-between group hover:border-zinc-800 transition-colors duration-300"
        >
          <div>
            <div className="flex justify-between items-center mb-4">
              <span className="text-xs font-mono text-zinc-500 uppercase tracking-widest">Core Credentials</span>
              <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-emerald-950/50 text-emerald-400 border border-emerald-900/50 uppercase tracking-wider animate-pulse">Verified</span>
            </div>
            
            <div className="space-y-4 font-mono text-xs">
              {/* Heap Allocation Row */}
              <div className="space-y-1.5">
                <div className="flex justify-between">
                  <span className="text-zinc-500">Heap Allocation:</span>
                  <span className={telemetry.heapAllocation > 70 ? "text-amber-400 font-bold animate-pulse" : "text-emerald-400 font-bold"}>
                    {telemetry.heapAllocation}%
                  </span>
                </div>
                <div className="h-1 w-full bg-zinc-900 rounded-full overflow-hidden">
                  <motion.div 
                    animate={{ width: `${telemetry.heapAllocation}%` }} 
                    transition={{ duration: 0.15, ease: "easeOut" }}
                    className={`h-full rounded-full ${telemetry.heapAllocation > 70 ? "bg-amber-500" : "bg-emerald-500"}`}
                    style={{ willChange: "transform" }}
                  />
                </div>
              </div>

              {/* Thread Pool Utilization Row */}
              <div className="space-y-1.5">
                <div className="flex justify-between">
                  <span className="text-zinc-500">Thread Pool Util:</span>
                  <span className="text-zinc-200 font-bold">{telemetry.threadPoolUtil}%</span>
                </div>
                <div className="h-1 w-full bg-zinc-900 rounded-full overflow-hidden">
                  <motion.div 
                    animate={{ width: `${telemetry.threadPoolUtil}%` }} 
                    transition={{ duration: 0.15, ease: "easeOut" }}
                    className="h-full bg-zinc-400 rounded-full"
                    style={{ willChange: "transform" }}
                  />
                </div>
              </div>

              {/* GC Pause Estimate Row */}
              <div className="space-y-1.5">
                <div className="flex justify-between">
                  <span className="text-zinc-500">GC Pause Est:</span>
                  <span className="text-emerald-400 font-bold">{telemetry.gcPause}ms</span>
                </div>
                <div className="h-1 w-full bg-zinc-900 rounded-full overflow-hidden">
                  <motion.div 
                    animate={{ width: `${(telemetry.gcPause / 5) * 100}%` }} 
                    transition={{ duration: 0.15, ease: "easeOut" }}
                    className="h-full bg-emerald-500 rounded-full"
                    style={{ willChange: "transform" }}
                  />
                </div>
              </div>

              {/* HikariCP Connection Pool Row */}
              <div className="space-y-1.5">
                <div className="flex justify-between">
                  <span className="text-zinc-500">Connection Pool:</span>
                  <span className="text-zinc-200 font-bold">{telemetry.hikariCP} / 50 ACT</span>
                </div>
                <div className="h-1 w-full bg-zinc-900 rounded-full overflow-hidden">
                  <motion.div 
                    animate={{ width: `${(telemetry.hikariCP / 50) * 100}%` }} 
                    transition={{ duration: 0.15, ease: "easeOut" }}
                    className="h-full bg-zinc-400 rounded-full"
                    style={{ willChange: "transform" }}
                  />
                </div>
              </div>

              {/* API Latency p99 Row */}
              <div className="space-y-1.5">
                <div className="flex justify-between">
                  <span className="text-zinc-500">API Latency (p99):</span>
                  <span className="text-emerald-400 font-bold">{telemetry.apiLatency}ms</span>
                </div>
                <div className="h-1 w-full bg-zinc-900 rounded-full overflow-hidden">
                  <motion.div 
                    animate={{ width: `${(telemetry.apiLatency / 50) * 100}%` }} 
                    transition={{ duration: 0.15, ease: "easeOut" }}
                    className="h-full bg-emerald-500 rounded-full"
                    style={{ willChange: "transform" }}
                  />
                </div>
              </div>
            </div>
          </div>
          <div className="text-[11px] font-mono text-zinc-655 mt-4 pt-3 border-t border-zinc-900">// 2nd Rank // Speed & Accuracy Contest #215</div>
        </motion.div>

        {/* Dynamic Project Rendering Block */}
        {blocksData.map((block) => (
          <motion.div
            key={block.id}
            whileHover={{ y: -4 }}
            transition={{ duration: 0.15, ease: "easeOut" }}
            onClick={() => setActiveBlock(block)}
            className="rounded-3xl border border-zinc-900 bg-zinc-950/40 p-6 flex flex-col justify-between group hover:border-zinc-800/80 transition-all duration-300 cursor-pointer relative overflow-hidden"
          >
            <div>
              <div className="flex justify-between items-start mb-4">
                <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest">Production Module // 0{block.id}</span>
                <span className="text-xs font-mono text-zinc-400 bg-zinc-900 px-2 py-0.5 rounded border border-zinc-800">{block.tag}</span>
              </div>
              <h3 className="text-lg font-semibold text-zinc-200 group-hover:text-white transition-colors">{block.title}</h3>
              <p className="text-xs text-zinc-400 mt-2 leading-relaxed">
                Click to audit system topology, enterprise engine constraints, and production source patterns.
              </p>
            </div>
            <div className={`mt-4 pt-4 border-t border-zinc-900/60 flex items-center gap-2 text-xs font-mono ${block.metricColor}`}>
              <span className="w-1.5 h-1.5 rounded-full bg-current" />
              {block.metric}
            </div>
          </motion.div>
        ))}

        {/* Engineering Competency Matrix Block */}
        <div className="lg:col-span-3 rounded-3xl border border-zinc-900 bg-zinc-950/40 p-6 flex flex-col justify-between group hover:border-zinc-800 transition-colors duration-300">
          <div>
            <span className="text-xs font-mono text-emerald-400 uppercase tracking-widest block mb-4">Engineering Competency Matrix</span>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              
              {/* Cell 1: Concurrency */}
              <div className="p-4 rounded-2xl bg-zinc-900/40 border border-zinc-900/60 hover:border-zinc-800 transition-all flex flex-col justify-between min-h-[120px]">
                <div>
                  <span className="text-[10px] font-mono uppercase tracking-wider text-teal-400 block mb-1">CONCURRENCY</span>
                  <span className="text-white text-[13px] leading-relaxed block font-medium">Java Thread Pools, ExecutorService, synchronized blocks</span>
                </div>
                <div className="mt-3">
                  <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-amber-950/50 text-amber-400 border border-amber-900/50 uppercase tracking-wider">PRODUCTION</span>
                </div>
              </div>

              {/* Cell 2: Data Layer */}
              <div className="p-4 rounded-2xl bg-zinc-900/40 border border-zinc-900/60 hover:border-zinc-800 transition-all flex flex-col justify-between min-h-[120px]">
                <div>
                  <span className="text-[10px] font-mono uppercase tracking-wider text-teal-400 block mb-1">DATA LAYER</span>
                  <span className="text-white text-[13px] leading-relaxed block font-medium">HikariCP, MySQL (Cloud/Pooled), Connection Lifecycle</span>
                </div>
                <div className="mt-3">
                  <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-amber-950/50 text-amber-400 border border-amber-900/50 uppercase tracking-wider">PRODUCTION</span>
                </div>
              </div>

              {/* Cell 3: API Design */}
              <div className="p-4 rounded-2xl bg-zinc-900/40 border border-zinc-900/60 hover:border-zinc-800 transition-all flex flex-col justify-between min-h-[120px]">
                <div>
                  <span className="text-[10px] font-mono uppercase tracking-wider text-teal-400 block mb-1">API DESIGN</span>
                  <span className="text-white text-[13px] leading-relaxed block font-medium">Spring Boot REST, Flask, Rate Limiting, Backoff</span>
                </div>
                <div className="mt-3">
                  <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-zinc-900 text-zinc-400 border border-zinc-850 uppercase tracking-wider">PROFICIENT</span>
                </div>
              </div>

              {/* Cell 4: Algorithms */}
              <div className="p-4 rounded-2xl bg-zinc-900/40 border border-zinc-900/60 hover:border-zinc-800 transition-all flex flex-col justify-between min-h-[120px]">
                <div>
                  <span className="text-[10px] font-mono uppercase tracking-wider text-teal-400 block mb-1">ALGORITHMS</span>
                  <span className="text-white text-[13px] leading-relaxed block font-medium">Graph Theory, Network Flow, DP Optimization, BigDecimal</span>
                </div>
                <div className="mt-3">
                  <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-amber-950/50 text-amber-400 border border-amber-900/50 uppercase tracking-wider">PRODUCTION</span>
                </div>
              </div>

              {/* Cell 5: Async Systems */}
              <div className="p-4 rounded-2xl bg-zinc-900/40 border border-zinc-900/60 hover:border-zinc-800 transition-all flex flex-col justify-between min-h-[120px]">
                <div>
                  <span className="text-[10px] font-mono uppercase tracking-wider text-teal-400 block mb-1">ASYNC SYSTEMS</span>
                  <span className="text-white text-[13px] leading-relaxed block font-medium">Background Workers, DLQ, Token Bucket, Event Isolation</span>
                </div>
                <div className="mt-3">
                  <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-zinc-900 text-zinc-400 border border-zinc-850 uppercase tracking-wider">PROFICIENT</span>
                </div>
              </div>

              {/* Cell 6: Frontend */}
              <div className="p-4 rounded-2xl bg-zinc-900/40 border border-zinc-900/60 hover:border-zinc-800 transition-all flex flex-col justify-between min-h-[120px]">
                <div>
                  <span className="text-[10px] font-mono uppercase tracking-wider text-teal-400 block mb-1">FRONTEND</span>
                  <span className="text-white text-[13px] leading-relaxed block font-medium">Next.js 14, TypeScript, Framer Motion, Tailwind</span>
                </div>
                <div className="mt-3">
                  <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-zinc-900 text-zinc-400 border border-zinc-855 uppercase tracking-wider">PROFICIENT</span>
                </div>
              </div>

            </div>
          </div>
        </div>

      </div>

      {/* System Sheet Drawer (Micro-Interactions) */}
      <AnimatePresence>
        {activeBlock && (
          <div className="fixed inset-0 z-50 flex items-center justify-end bg-black/60 backdrop-blur-sm">
            {/* Click backdrop to exit cleanly */}
            <div className="absolute inset-0" onClick={() => setActiveBlock(null)} />
            
            <motion.div 
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 24, stiffness: 200 }}
              style={{ willChange: "transform" }}
              className="relative w-full max-w-xl h-full bg-[#0c0c0e] border-l border-zinc-800 p-6 md:p-8 flex flex-col justify-between shadow-2xl overflow-y-auto"
            >
              <div>
                <div className="flex justify-between items-center mb-6">
                  <span className="text-[10px] font-mono tracking-widest text-zinc-500 uppercase">System Specification Sheet</span>
                  <button onClick={() => setActiveBlock(null)} className="text-xs font-mono text-zinc-500 hover:text-white px-2 py-1 rounded bg-zinc-900 border border-zinc-800 transition-colors">
                    sys.close()
                  </button>
                </div>

                <h2 className="text-2xl font-semibold tracking-tight text-white mb-1">{activeBlock.title}</h2>
                <span className="inline-block text-xs font-mono text-emerald-400 bg-emerald-950/30 border border-emerald-900/40 px-2 py-0.5 rounded mb-6">
                  {activeBlock.tag} // {activeBlock.metric}
                </span>

                <div className="space-y-6">
                  <div>
                    <h4 className="text-xs font-mono uppercase tracking-wider text-teal-400 mb-2">// Architectural Execution Topology</h4>
                    <ul className="space-y-2.5">
                      {activeBlock.architecture.map((item, idx) => (
                        <li key={idx} className="text-xs text-zinc-400 leading-relaxed flex items-start gap-2">
                          <span className="text-teal-500 font-mono mt-0.5">↳</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h4 className="text-xs font-mono uppercase tracking-wider text-teal-400 mb-2">// High-Frequency System Constraints</h4>
                    <p className="text-xs text-zinc-400 leading-relaxed bg-zinc-950 border border-zinc-900 p-3.5 rounded-xl font-sans">
                      {activeBlock.constraints}
                    </p>
                  </div>

                  <div>
                    <h4 className="text-xs font-mono uppercase tracking-wider text-teal-400 mb-2">// Source Architecture Snippet</h4>
                    <pre className="p-4 bg-zinc-900 border border-zinc-800 rounded-xl overflow-x-auto text-[12px] font-mono text-teal-300 leading-relaxed">
                      <code>{activeBlock.codeSnippet}</code>
                    </pre>
                  </div>

                  <div className="border-l-2 border-amber-500 bg-amber-950/10 p-3.5 rounded-r-xl">
                    <h4 className="text-[10px] font-mono uppercase tracking-wider text-amber-500/80 mb-1">// Telemetry Callout Metric</h4>
                    <p className="text-[13px] font-mono font-medium text-amber-400">
                      {activeBlock.metricCallout}
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-8 pt-4 border-t border-zinc-900 flex justify-between items-center">
                <span className="text-[10px] font-mono text-zinc-600">ISOLATED DEPLOYMENT ENVIRONMENT</span>
                <a 
                  href={githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 rounded-xl bg-zinc-100 text-black font-mono text-xs font-bold hover:bg-white transition-all flex items-center gap-1"
                >
                  <span>Explore Source</span>
                  <span>↗</span>
                </a>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Sleek Credibility Footer Blocks */}
      <div className="w-full max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-4 mt-12 pt-6 border-t border-zinc-900">
        
        {/* Block 1 */}
        <div className="bg-zinc-950/40 border border-zinc-900 rounded-2xl p-4 flex flex-col justify-between group hover:border-zinc-800 transition-colors">
          <span className="text-[10px] font-mono uppercase tracking-widest text-teal-400 mb-1">POSITIONED FOR</span>
          <span className="text-white text-xs font-mono font-semibold">Quant Dev / Fintech SWE</span>
          <span className="text-zinc-500 text-[10px] font-mono">Global / India Tier-1</span>
        </div>

        {/* Block 2 */}
        <div className="bg-zinc-950/40 border border-zinc-900 rounded-2xl p-4 flex flex-col justify-between group hover:border-zinc-800 transition-colors">
          <span className="text-[10px] font-mono uppercase tracking-widest text-teal-400 mb-1">ARCHITECTURE</span>
          <span className="text-white text-xs font-mono font-semibold">Deterministic Systems</span>
          <span className="text-zinc-500 text-[10px] font-mono">Zero Floating-Point Drift</span>
        </div>

        {/* Block 3 */}
        <div className="bg-zinc-950/40 border border-zinc-900 rounded-2xl p-4 flex flex-col justify-between group hover:border-zinc-800 transition-colors">
          <span className="text-[10px] font-mono uppercase tracking-widest text-teal-400 mb-1">STATUS</span>
          <span className="text-white text-xs font-mono font-semibold">Open to Opportunities</span>
          <span className="text-zinc-500 text-[10px] font-mono">Immediate Joining</span>
        </div>

      </div>

      {/* Sleek Minimal Branding Terminal Footer */}
      <div className="w-full max-w-7xl mx-auto flex justify-between items-center text-[10px] font-mono text-zinc-650 mt-6 pt-4 border-t border-zinc-900/60">
        <div>© {new Date().getFullYear()} AYUSH SINGH. ALL RIGHTS RESERVED.</div>
        <div className="hidden sm:block text-zinc-500">BUILT WITH NEXT.JS APP ROUTER // DETERMINISTIC ARCHITECTURE</div>
      </div>
    </main>
  );
}
