import React from 'react';

const checks = {
  url: {
    heading: 'Check a URL QR code before printing a batch',
    example: <>Suppose the front desk poster should open <code>example.com/book?ref=desk</code> and the window poster should use <code>ref=window</code>. Compare the full address in each QR image with the artwork label. Both links may look identical once the booking page opens.</>,
    next: <>For several posters, use the <a className="underline" href="/tools/bulk-qr-generator">bulk QR generator</a> with a CSV headed <code>name,url</code>. Put <code>desk</code> in the first name field to get <code>001-desk.png</code>. The filename helps you place the image but does not change the link.</>,
  },
  wifi: {
    heading: 'Test a guest Wi-Fi sign on a new phone',
    example: <>If the guest network is <code>Cafe Guest</code>, look for <code>S:Cafe Guest;</code> in the decoded text. A missing space can point to a different network. The result can also show your password, so keep it off shared screens.</>,
    next: <>Try the printed sign with a phone that has never joined this network. Use its camera to join, then turn off mobile data and open a webpage. If a welcome screen appears, add a line to the sign telling guests to complete that step.</>,
  },
  whatsapp: {
    heading: 'Test the message in a downloaded WhatsApp QR code',
    example: <>For a shop window, try “Is the blue chair available?” as the opening message. Expect a <code>wa.me</code> link with your international number followed by <code>?text=</code>. Spaces appear as <code>%20</code> in the link.</>,
    next: <>Open your own test link on a second phone. Check the recipient and read the draft. If the customer would see literal <code>%20</code> characters in the chat box, enter ordinary spaces in the generator and download a fresh PNG. Close the draft without sending.</>,
  },
  business: {
    heading: 'Check the contact saved from a business card QR code',
    example: <>For the sample name card, look for <code>BEGIN:VCARD</code>, <code>FN:Alex Example</code> and <code>EMAIL:alex@example.com</code>. If you only see a website address, the code opens a page instead of carrying the contact fields.</>,
    next: <>Scan a paper proof with a phone that has no existing entry for this person. Preview the new contact and compare the name, company and email with the printed card. If you want a conversation instead, create a <a className="underline" href="/tools/whatsapp">WhatsApp QR code with a draft message</a>.</>,
  },
};

export function PrintCheck({ tool }: { tool: keyof typeof checks }) {
  const check = checks[tool];
  return (
    <div data-print-check={tool} className="space-y-2 rounded-xl border border-slate-200 bg-white p-4 text-sm leading-relaxed text-slate-700 [overflow-wrap:anywhere]">
      <h3 className="text-base font-bold text-slate-900">{check.heading}</h3>
      <p>Choose your exported PNG in the <a className="font-semibold text-indigo-700 underline" href="/tools/qr-scanner">QR scanner</a> to read what the image contains.</p>
      <p>{check.example}</p>
      <p>{check.next}</p>
    </div>
  );
}
