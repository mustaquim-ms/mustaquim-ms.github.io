import { useEffect, useState } from 'react';

export function downloadMustaquimVCard(): void {
  const vcard = [
    'BEGIN:VCARD',
    'VERSION:3.0',
    'N:Ahmad;Mustaquim;;;',
    'FN:Mustaquim Ahmad',
    'ORG:Omnicare Diagnostic Ltd.',
    'TITLE:Information Technology Officer · Cyber Operations · AIOps',
    'EMAIL;TYPE=INTERNET,PREF:mustaquimmahmad@gmail.com',
    'URL:https://mustaquim-ms.github.io/',
    'ADR;TYPE=WORK:;;Dhaka;;Dhaka;;Bangladesh',
    'NOTE:9+ yrs Enterprise IT Infrastructure, Zero-Trust Security, Dual-WAN HA & AIOps Research (3 Zenodo DOIs). GitHub: https://github.com/mustaquim-ms | LinkedIn: https://www.linkedin.com/in/mustaquimahmad/',
    'END:VCARD',
  ].join('\r\n');

  const blob = new Blob([vcard], { type: 'text/vcard;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'Mustaquim_Ahmad.vcf';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export function useDhakaClock(): { timeStr: string; dayStr: string } {
  const format = () => {
    const now = new Date();
    try {
      const timeStr = new Intl.DateTimeFormat('en-US', {
        timeZone: 'Asia/Dhaka',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: true,
      }).format(now);
      const dayStr = new Intl.DateTimeFormat('en-US', {
        timeZone: 'Asia/Dhaka',
        weekday: 'short',
        month: 'short',
        day: 'numeric',
      }).format(now);
      return { timeStr, dayStr };
    } catch {
      return { timeStr: now.toISOString().slice(11, 19) + ' UTC', dayStr: 'Dhaka · UTC+6' };
    }
  };

  const [clock, setClock] = useState(format);

  useEffect(() => {
    const id = window.setInterval(() => setClock(format()), 1000);
    return () => window.clearInterval(id);
  }, []);

  return clock;
}
