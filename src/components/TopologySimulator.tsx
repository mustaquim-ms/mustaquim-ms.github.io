import React, { useMemo, useState } from "react";
import {
  Activity,
  AlertTriangle,
  Database,
  Globe,
  Router,
  Server,
  ShieldAlert,
  ShieldCheck,
  WifiOff,
  Zap,
} from "lucide-react";
import { soundFx } from "../utils/audio";

interface TopologySimulatorProps {
  isDefcon?: boolean;
}

type SimScenario = "normal" | "isp-outage" | "ssh-attack";

interface SimTelemetry {
  badge: string;
  headline: string;
  convergenceTime: string;
  packetLoss: string;
  activeIsp: string;
  threatStatus: string;
  events: Array<{ time: string; level: "ok" | "warn" | "alert"; text: string }>;
}

const SCENARIO_DATA: Record<SimScenario, SimTelemetry> = {
  normal: {
    badge: "DUAL-WAN ACTIVE · ZERO-TRUST NOMINAL",
    headline:
      "Primary Fiber-1 forwarding clinical & corporate traffic while ISP-2 maintains warm BGP/recursive standby.",
    convergenceTime: "0.0s (Steady State)",
    packetLoss: "0.00%",
    activeIsp: "ISP-1 Primary (Active) · ISP-2 Standby",
    threatStatus: "SSH Sentinel Armed · 0 Active Blocks",
    events: [
      {
        time: "T+00.0s",
        level: "ok",
        text: "[MikroTik-PCC] Recursive gateway check 1.1.1.1 via ISP-1 -> 1.1ms RTT OK.",
      },
      {
        time: "T+00.4s",
        level: "ok",
        text: "[FortiGate-NGFW] Clinical VLAN-10 HMS/EMR policy inspection nominal.",
      },
      {
        time: "T+00.8s",
        level: "ok",
        text: "[SSH-Sentinel] Monitoring /var/log/auth.log on Bastion & PBX nodes (0 alerts).",
      },
    ],
  },
  "isp-outage": {
    badge: "ISP-1 FIBER CUT · AUTOMATIC <1.2s FAILOVER TO ISP-2",
    headline:
      "Upstream ISP-1 carrier lost carrier signal. MikroTik recursive watchdog re-routed default gateway to ISP-2 without dropping HMS/EMR sessions.",
    convergenceTime: "1.14s Failover",
    packetLoss: "0.00% Session Drop",
    activeIsp: "ISP-2 Redundant (Promoted Primary)",
    threatStatus: "99.9% Continuity Preserved",
    events: [
      {
        time: "T+00.0s",
        level: "alert",
        text: "[WAN1-PROBE] Fiber-1 gateway 103.x.x.1 unreachable (3 missed ICMP probes).",
      },
      {
        time: "T+00.8s",
        level: "warn",
        text: "[MikroTik-RouterOS] Demoting WAN1 distance -> promoting ISP-2 recursive route.",
      },
      {
        time: "T+01.1s",
        level: "ok",
        text: "[CONVERGED] Clinical HMS, EMR & PBX SIP trunks rerouted via ISP-2 (14ms RTT).",
      },
    ],
  },
  "ssh-attack": {
    badge: "BRUTE-FORCE DETECTED · AUTO IPTABLES JAIL ACTIVE",
    headline:
      "External botnet probed SSH port 22 on Linux Bastion / PBX. SSH Sentinel Alert isolated the offending subnet in under 50ms.",
    convergenceTime: "42ms Containment",
    packetLoss: "100% Attacker Drops",
    activeIsp: "ISP-1 Primary · Edge ACL Hardened",
    threatStatus: "185.220.x.x Quarantined (iptables DROP)",
    events: [
      {
        time: "T+00.00s",
        level: "alert",
        text: "[SSH-AUTH] 6 failed root login bursts detected from 185.220.101.44 -> port 22.",
      },
      {
        time: "T+00.04s",
        level: "warn",
        text: "[SSH-Sentinel] Rule triggered: injecting iptables INPUT DROP + webhook alert.",
      },
      {
        time: "T+00.09s",
        level: "ok",
        text: "[FortiGate-NGFW] Clinical HMS/EMR & Core VLANs fully isolated from edge probe.",
      },
    ],
  },
};

export const TopologySimulator: React.FC<TopologySimulatorProps> = ({
  isDefcon = false,
}) => {
  const [scenario, setScenario] = useState<SimScenario>("normal");

  const activeScenario: SimScenario = useMemo(() => {
    if (isDefcon && scenario === "normal") return "ssh-attack";
    return scenario;
  }, [isDefcon, scenario]);

  const data = SCENARIO_DATA[activeScenario];
  const isIspDown = activeScenario === "isp-outage";
  const isAttack = activeScenario === "ssh-attack";

  const handleSelect = (next: SimScenario) => {
    setScenario(next);
    soundFx.playTick(next === "normal" ? 1020 : 780, 0.03);
  };

  return (
    <div className="rounded-3xl bg-[#040710]/92 border border-white/10 p-6 sm:p-8 space-y-6">
      {/* Control Bar */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-white/[0.08] pb-5">
        <div>
          <div
            className={`text-xs font-mono font-semibold tracking-wider ${
              isIspDown
                ? "text-[#e5c17a]"
                : isAttack
                  ? "text-red-400"
                  : "text-[#6ee7b7]"
            }`}
          >
            {data.badge}
          </div>
          <p className="text-sm text-slate-300 mt-1.5 max-w-2xl leading-relaxed">
            {data.headline}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => handleSelect("normal")}
            className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
              activeScenario === "normal"
                ? "bg-[#6ee7b7]/15 text-[#6ee7b7] border border-[#6ee7b7]/45"
                : "bg-white/[0.03] text-slate-300 hover:text-white border border-white/10"
            }`}
          >
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>Normal HA Flow</span>
          </button>

          <button
            type="button"
            onClick={() => handleSelect("isp-outage")}
            className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
              activeScenario === "isp-outage"
                ? "bg-[#e5c17a]/15 text-[#e5c17a] border border-[#e5c17a]/45"
                : "bg-white/[0.03] text-slate-300 hover:text-white border border-white/10"
            }`}
          >
            <WifiOff className="w-3.5 h-3.5" />
            <span>Simulate ISP-1 Outage</span>
          </button>

          <button
            type="button"
            onClick={() => handleSelect("ssh-attack")}
            className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
              activeScenario === "ssh-attack"
                ? "bg-red-500/15 text-red-300 border border-red-400/45"
                : "bg-white/[0.03] text-slate-300 hover:text-white border border-white/10"
            }`}
          >
            <ShieldAlert className="w-3.5 h-3.5" />
            <span>Simulate SSH Brute-Force</span>
          </button>
        </div>
      </div>

      {/* Interactive Node Pipeline */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-4 items-stretch">
        {/* Column 1: Dual-ISP Uplinks */}
        <div className="flex flex-col gap-3 justify-between">
          <div
            className={`p-4 rounded-2xl border transition-all ${
              isIspDown
                ? "bg-red-500/10 border-red-400/45 text-red-200"
                : "bg-[#070b15] border-[#6ee7b7]/35 text-white"
            }`}
          >
            <div className="flex items-center justify-between gap-2 mb-1.5">
              <span className="text-xs font-bold flex items-center gap-1.5">
                <Globe className="w-3.5 h-3.5" />
                ISP-1 Primary
              </span>
              <span className="font-mono text-[10px] tabular-nums">
                {isIspDown ? "LINK DOWN" : "1.1ms ACTIVE"}
              </span>
            </div>
            <div className="text-[11px] text-slate-400">
              {isIspDown
                ? "Carrier LOS detected · Traffic drained"
                : "Dedicated Enterprise Fiber WAN1"}
            </div>
          </div>

          <div
            className={`p-4 rounded-2xl border transition-all ${
              isIspDown
                ? "bg-[#6ee7b7]/12 border-[#6ee7b7]/55 text-white shadow-[0_0_24px_rgba(110,231,183,0.18)]"
                : "bg-[#070b15] border-white/12 text-slate-200"
            }`}
          >
            <div className="flex items-center justify-between gap-2 mb-1.5">
              <span className="text-xs font-bold flex items-center gap-1.5">
                <Globe className="w-3.5 h-3.5 text-[#e5c17a]" />
                ISP-2 Redundant
              </span>
              <span className="font-mono text-[10px] text-[#6ee7b7] tabular-nums">
                {isIspDown ? "ACTIVE FAILOVER" : "WARM STANDBY"}
              </span>
            </div>
            <div className="text-[11px] text-slate-400">
              {isIspDown
                ? "Carrying 100% enterprise & SIP load"
                : "Secondary Carrier BGP / Recursive Backup"}
            </div>
          </div>
        </div>

        {/* Column 2: MikroTik Dual-WAN RouterOS */}
        <div className="p-4 rounded-2xl bg-[#070b15] border border-[#e5c17a]/35 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-2">
              <Router className="w-5 h-5 text-[#e5c17a]" />
              <span className="font-mono text-[10px] text-[#e5c17a]">
                MTCNA CORE
              </span>
            </div>
            <div className="text-sm font-bold text-white">
              MikroTik RouterOS
            </div>
            <div className="text-xs text-slate-400 mt-1 leading-relaxed">
              Dual-WAN recursive failover, PCC mangle queues &amp; QoS voice
              priority.
            </div>
          </div>
          <div className="mt-4 pt-3 border-t border-white/[0.06] font-mono text-[11px] text-slate-300 tabular-nums">
            {isIspDown
              ? "Gateway: WAN2 (1.14s switch)"
              : "Gateway: WAN1 Primary"}
          </div>
        </div>

        {/* Column 3: FortiGate NGFW Perimeter */}
        <div
          className={`p-4 rounded-2xl border flex flex-col justify-between transition-all ${
            isAttack
              ? "bg-red-500/10 border-red-400/50 shadow-[0_0_24px_rgba(248,113,113,0.18)]"
              : "bg-[#070b15] border-[#6ee7b7]/35"
          }`}
        >
          <div>
            <div className="flex items-center justify-between mb-2">
              {isAttack ? (
                <AlertTriangle className="w-5 h-5 text-red-400" />
              ) : (
                <ShieldCheck className="w-5 h-5 text-[#6ee7b7]" />
              )}
              <span
                className={`font-mono text-[10px] ${isAttack ? "text-red-300" : "text-[#6ee7b7]"}`}
              >
                {isAttack ? "DROP RULE ACTIVE" : "NGFW POLICY"}
              </span>
            </div>
            <div className="text-sm font-bold text-white">FortiGate NGFW</div>
            <div className="text-xs text-slate-400 mt-1 leading-relaxed">
              Deep packet inspection, Zero-Trust ACL segmentation &amp; IPS
              blocking.
            </div>
          </div>
          <div className="mt-4 pt-3 border-t border-white/[0.06] font-mono text-[11px] text-slate-300 tabular-nums">
            {isAttack ? "Dropped: 185.220.101.44" : "Inspecting 100+ Nodes"}
          </div>
        </div>

        {/* Column 4: Core VLAN Switch & PRTG */}
        <div className="p-4 rounded-2xl bg-[#070b15] border border-white/12 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-2">
              <Zap className="w-5 h-5 text-[#38bdf8]" />
              <span className="font-mono text-[10px] text-[#38bdf8]">
                802.1Q TRUNK
              </span>
            </div>
            <div className="text-sm font-bold text-white">Core VLAN Switch</div>
            <div className="text-xs text-slate-400 mt-1 leading-relaxed">
              Isolated Clinical HMS, Endpoint Fleet, Signage Mesh &amp; PRTG
              telemetry.
            </div>
          </div>
          <div className="mt-4 pt-3 border-t border-white/[0.06] font-mono text-[11px] text-slate-300 tabular-nums">
            VLAN 10 · 20 · 30 Isolated
          </div>
        </div>

        {/* Column 5: Protected Clinical & Linux Bastion Targets */}
        <div className="flex flex-col gap-3 justify-between">
          <div className="p-4 rounded-2xl bg-[#070b15] border border-[#6ee7b7]/30">
            <div className="flex items-center justify-between gap-2 mb-1.5">
              <span className="text-xs font-bold text-white flex items-center gap-1.5">
                <Database className="w-3.5 h-3.5 text-[#6ee7b7]" />
                Clinical HMS / EMR
              </span>
              <span className="font-mono text-[10px] text-[#6ee7b7]">
                PROTECTED
              </span>
            </div>
            <div className="text-[11px] text-slate-400">
              500+ enterprise endpoints · zero downtime during WAN/SSH events
            </div>
          </div>

          <div
            className={`p-4 rounded-2xl border transition-all ${
              isAttack
                ? "bg-[#e5c17a]/10 border-[#e5c17a]/55"
                : "bg-[#070b15] border-white/12"
            }`}
          >
            <div className="flex items-center justify-between gap-2 mb-1.5">
              <span className="text-xs font-bold text-white flex items-center gap-1.5">
                <Server className="w-3.5 h-3.5 text-[#e5c17a]" />
                Linux Bastion / PBX
              </span>
              <span className="font-mono text-[10px] text-[#e5c17a]">
                {isAttack ? "JAIL ENFORCED" : "SENTINEL ON"}
              </span>
            </div>
            <div className="text-[11px] text-slate-400">
              {isAttack
                ? "SSH Sentinel quarantined brute-force attacker in 42ms"
                : "SSH Sentinel Alert + VoIP Call-Center PBX"}
            </div>
          </div>
        </div>
      </div>

      {/* Metrics & Live Event Trace */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 pt-2">
        <div className="lg:col-span-5 grid grid-cols-2 gap-3 tabular-nums">
          <div className="p-3.5 rounded-xl bg-[#03050a] border border-white/[0.08]">
            <div className="text-[11px] text-slate-500">Convergence Speed</div>
            <div className="text-sm font-bold text-white mt-1">
              {data.convergenceTime}
            </div>
          </div>
          <div className="p-3.5 rounded-xl bg-[#03050a] border border-white/[0.08]">
            <div className="text-[11px] text-slate-500">Clinical Data Loss</div>
            <div className="text-sm font-bold text-[#6ee7b7] mt-1">
              {data.packetLoss}
            </div>
          </div>
          <div className="p-3.5 rounded-xl bg-[#03050a] border border-white/[0.08] col-span-2">
            <div className="text-[11px] text-slate-500">
              Active Routing &amp; Defense State
            </div>
            <div className="text-xs font-semibold text-slate-200 mt-1">
              {data.activeIsp} · {data.threatStatus}
            </div>
          </div>
        </div>

        <div className="lg:col-span-7 p-4 rounded-2xl bg-[#03050a] border border-white/[0.08] font-mono text-xs space-y-2">
          <div className="flex items-center gap-2 text-[11px] text-slate-400 pb-1.5 border-b border-white/[0.06]">
            <Activity className="w-3.5 h-3.5 text-[#6ee7b7]" />
            <span>Simulated Telemetry Event Trace</span>
          </div>
          {data.events.map((ev, idx) => (
            <div key={idx} className="flex items-start gap-3 leading-relaxed">
              <span className="text-slate-500 shrink-0 tabular-nums">
                {ev.time}
              </span>
              <span
                className={
                  ev.level === "alert"
                    ? "text-red-300"
                    : ev.level === "warn"
                      ? "text-[#e5c17a]"
                      : "text-[#6ee7b7]"
                }
              >
                {ev.text}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
