import type { ReactNode } from "react";

function Diagram({ label, children }: { label: string; children: ReactNode }) {
  return (
    <svg viewBox="0 0 400 176" role="img" aria-label={label} className="block w-full bg-gradient-to-br from-[#f1fbfa] to-[#dbf0f4]">
      <g stroke="#0f7783" strokeWidth=".6" opacity=".12">
        {Array.from({ length: 16 }, (_, i) => <path key={i} d={`M${20 + i * 24} 0v176`} />)}
        {Array.from({ length: 7 }, (_, i) => <path key={i} d={`M0 ${16 + i * 24}h400`} />)}
      </g>
      <g fill="none" strokeLinejoin="round" strokeLinecap="round">{children}</g>
    </svg>
  );
}

// Conceptual pulse shapes only. No device or patient recordings.
const pulse = "M0 0 C11 0 11 -49 20 -49 S30 -16 39 -20 Q46 -26 50 -16 C55 -6 62 0 72 0";

export function WeakSignal() {
  return (
    <Diagram label="A small pulse signal against background noise, with a magnified view of one pulse.">
      <path d="M20 96H380" stroke="#8eb9c4" strokeDasharray="3 5" />
      <g stroke="#80aab5" strokeWidth="1.4">
        {[20, 84, 148, 212].map((x) => (
          <path key={x} transform={`translate(${x} 94)`} d="M0 0l3 6 4 -15 3 10 4 -6 4 15 4 -9 3 5 3 -18 4 14 4 -7 3 10 4 -3 4 6 4 -10 3 6 3 -12 4 14 3 -6" />
        ))}
      </g>
      {[20, 84, 148, 212].map((x) => (
        <path key={x} d={pulse} transform={`translate(${x} 99) scale(.889 .39)`} stroke="#06787e" strokeWidth="2.6" vectorEffect="non-scaling-stroke" />
      ))}
      <g stroke="#378f9c" strokeWidth="1.5">
        <rect x="147" y="66" width="73" height="51" rx="8" strokeDasharray="4 4" />
        <path d="M215 67 274 31M215 116 274 145" strokeDasharray="4 4" />
        <circle cx="307" cy="88" r="68" fill="#f9ffff" />
      </g>
      <circle cx="307" cy="88" r="62" stroke="#c9e8e9" />
      <path d="M255 112h104M279 45v88" stroke="#acd6db" strokeDasharray="3 4" />
      <path d={pulse} transform="translate(257 112) scale(1.38 1.28)" stroke="#00777e" strokeWidth="2.5" />
      <circle cx="285" cy="49" r="5" fill="#08a8ae" stroke="white" strokeWidth="2" />
    </Diagram>
  );
}

export function MotionSignal() {
  return (
    <Diagram label="A pulse waveform with an irregular segment highlighted where movement disturbs the signal.">
      <rect x="151" y="23" width="98" height="130" rx="8" fill="#fce6d5" opacity=".8" />
      <path d="M151 34v108m98 0V34" stroke="#c06439" strokeDasharray="4 5" />
      <path d="M172 39h56m-49 -6 -7 6 7 6m42 -12 7 6 -7 6" stroke="#a64d26" strokeWidth="2.2" />
      <path d="M20 116H380" stroke="#8eb9c4" strokeDasharray="3 5" />
      {[20, 92, 236, 308].map((x) => (
        <path key={x} d={pulse} transform={`translate(${x} 116)`} stroke="#06787e" strokeWidth="3" />
      ))}
      <path d={pulse} transform="translate(164 116)" stroke="#086974" strokeDasharray="4 5" strokeWidth="1.8" />
      <path d="M151 111l6 -14 5 21 6 -39 6 55 5 -33 5 7 7 -53 6 35 4 -9 6 45 5 -52 6 32 5 -14 7 31 6 -7" stroke="#c45b2e" strokeWidth="3" />
      <g fill="#06787e" stroke="white" strokeWidth="2">
        <circle cx="40" cy="67" r="4.5" /><circle cx="112" cy="67" r="4.5" />
        <circle cx="256" cy="67" r="4.5" /><circle cx="328" cy="67" r="4.5" />
      </g>
    </Diagram>
  );
}

export function OpticalPaths() {
  return (
    <Diagram label="Red and infrared light paths between emitters and detectors through three illustrative tissue cross sections with different pigmentation.">
      {["#edbb91", "#bc805c", "#80513e"].map((tone, i) => (
        <g key={tone} transform={`translate(${80 + i * 120} 0)`}>
          <ellipse cx="1" cy="152" rx="38" ry="5" fill="#a0c9d0" opacity=".45" />
          <rect x="-24" y="135" width="48" height="14" rx="5" fill="#1b4a60" />
          <rect x="-15" y="135" width="30" height="4" rx="2" fill="#42bfc2" />
          <path d="M-47 71 6 57 47 70 47 113 -6 126 -47 113Z" fill="#ebad86" />
          <path d="M-47 71 -6 83 47 70V101L-6 114 -47 101Z" fill="#f8cfad" />
          <path d="M-47 64 -6 76V126L-47 113Z" fill="#93452e" opacity=".19" />
          <path d="M-47 64 6 51 47 64 -6 77Z" fill={tone} />
          <path d="M-47 64 -6 77 47 64V74L-6 87 -47 74Z" fill={tone} />
          <path d="M-47 64 -6 77 47 64V74L-6 87 -47 74Z" fill="#53231c" opacity=".24" />
          <path d="M-47 64 -6 77 47 64" stroke="white" opacity=".55" />
          <g strokeWidth="3.2">
            <path d="M-9 36V64L-17 84 -5 100 -9 134" stroke="#d53e4f" />
            <path d="M9 36V65L17 89 8 107 9 134" stroke="#454690" strokeDasharray="5 5" />
          </g>
          <rect x="-24" y="21" width="48" height="15" rx="5" fill="#1b4a60" />
          <rect x="-15" y="32" width="12" height="6" rx="2" fill="#ff7377" />
          <rect x="3" y="32" width="12" height="6" rx="2" fill="#a7aafa" />
        </g>
      ))}
    </Diagram>
  );
}
