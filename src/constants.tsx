import React from 'react';
import { 
  AlertTriangle, 
  PhoneCall, 
  FileText, 
  Scale, 
  ShieldCheck, 
  ClipboardCheck 
} from 'lucide-react';

export interface ActionItem {
  id: string;
  title: string;
  note: string;
  tag: 'URGENT' | 'LEGAL' | 'DOCUMENT' | 'IMPORTANT';
}

export interface Phase {
  id: string;
  icon: React.ReactNode;
  days: string;
  title: string;
  description: string;
  items: ActionItem[];
  alert?: {
    icon: React.ReactNode;
    text: React.ReactNode;
  };
  script?: {
    label: string;
    text: string;
  };
  info?: React.ReactNode;
}

export const PHASES: Phase[] = [
  {
    id: 'phase1',
    icon: <AlertTriangle className="text-red-lt" />,
    days: 'Days 1–5',
    title: 'Emergency Response',
    description: 'The first five days are the most consequential of your entire case. Every action or inaction here echoes forward. Move fast, stay calm, document everything.',
    alert: {
      icon: <AlertTriangle className="text-red-lt" />,
      text: <span><strong>If your child has been removed:</strong> CAS must bring you to court within 5 days. This is the law — CYFSA s.75. Do not wait for them to call you. Call Legal Aid Ontario immediately: <strong>1-800-668-8258</strong></span>
    },
    items: [
      { id: 'ci-p1-1', title: 'Call Legal Aid Ontario: 1-800-668-8258', note: 'Do this before any other step. Get a certificate number if eligible. If not eligible, request a referral to duty counsel or Legal Aid clinics.', tag: 'URGENT' },
      { id: 'ci-p1-2', title: 'Write down every CAS worker\'s name, badge number, and what they said — word for word', note: 'Use your phone\'s notes app. Include the date, time, location, and who else was present. This becomes evidence.', tag: 'DOCUMENT' },
      { id: 'ci-p1-3', title: 'Do NOT sign anything without reading it completely and ideally without legal advice', note: 'Voluntary Service Agreements, safety plans, temporary care agreements — all have legal weight. "Voluntary" still affects your file.', tag: 'LEGAL' },
      { id: 'ci-p1-4', title: 'Record every visit and phone call (with notice to the other party)', note: 'Ontario is a single-party consent province. You can record calls you are a party to. Always state clearly "I am recording this conversation."', tag: 'DOCUMENT' },
      { id: 'ci-p1-5', title: 'Contact a trusted support person to be present at all CAS interactions', note: 'You have the right to have a support person present. This creates a witness and helps you stay grounded.', tag: 'LEGAL' },
      { id: 'ci-p1-6', title: 'Start a physical log / journal with dated entries', note: 'Write down everything. Who called, who visited, what was said, what was requested.', tag: 'DOCUMENT' },
      { id: 'ci-p1-7', title: 'Ask CAS in writing: "What are the specific concerns?"', note: 'Get the allegations in writing. You can\'t respond to vague concerns.', tag: 'LEGAL' },
    ],
    script: {
      label: 'Script: First CAS phone call',
      text: '"I want to cooperate with your concerns. Before we go any further, I\'m going to need everything in writing. I am also going to be consulting with a lawyer before I agree to anything or make any statements. Can you confirm your name, your worker number, and your direct phone number? I am writing this down."'
    },
    info: <span><strong>Know your Charter rights:</strong> You have the right to be free from unreasonable search and seizure (s.8), the right not to be arbitrarily detained (s.9), and the right to life, liberty and security of the person (s.7). CAS cannot enter your home without consent or a court order — unless they believe a child is in immediate danger.</span>
  },
  {
    id: 'phase2',
    icon: <PhoneCall className="text-red-lt" />,
    days: 'Days 6–15',
    title: 'Investigation Management',
    description: 'CAS is gathering information. This is where many parents inadvertently harm their own case. Every word, every gesture, every missed call is being noted.',
    items: [
      { id: 'ci-p2-1', title: 'Request all communications from CAS in writing (email or letter)', note: 'Tell them: "Going forward, please communicate with me in writing so we have an accurate record."', tag: 'DOCUMENT' },
      { id: 'ci-p2-2', title: 'Review and understand any safety plan you signed', note: 'Safety plan violations can be used against you in court. Know exactly what you agreed to.', tag: 'LEGAL' },
      { id: 'ci-p2-3', title: 'Cooperate with scheduled home visits', note: 'Refusing visits without reason looks bad. Cooperate but document. Have your support person present.', tag: 'IMPORTANT' },
      { id: 'ci-p2-4', title: 'Keep a log of every interaction', note: 'Your notes vs. their notes. Make yours more detailed. Courts review contemporaneous records carefully.', tag: 'DOCUMENT' },
      { id: 'ci-p2-5', title: 'Do not discuss your case on social media', note: 'Anything you say can and does get back to CAS workers. Social media posts have been used as evidence. Lock down all accounts.', tag: 'LEGAL' },
      { id: 'ci-p2-6', title: 'Voluntarily enroll in any helpful programs NOW', note: 'Proactive engagement shows good faith and looks far better than waiting to be ordered.', tag: 'IMPORTANT' },
      { id: 'ci-p2-7', title: 'Gather character references', note: 'Written letters from people who\'ve observed your parenting are powerful. Start asking now.', tag: 'DOCUMENT' },
      { id: 'ci-p2-8', title: 'Request disclosure', note: 'Under CYFSA s.312, you have rights to see your file. Ask your lawyer to request full disclosure.', tag: 'LEGAL' },
    ],
    script: {
      label: 'Script: Responding to a home visit request',
      text: '"Yes, I\'m available on [date]. I\'ll have a support person present. For my records, can you confirm in writing what the purpose of this visit is and what you\'ll be looking at?"'
    }
  },
  {
    id: 'phase3',
    icon: <FileText className="text-gold-lt" />,
    days: 'Days 16–25',
    title: 'Evidence & Documentation',
    description: 'Build your evidentiary foundation. Courts decide based on evidence, not emotion. Everything you gather now becomes part of your defense.',
    items: [
      { id: 'ci-p3-1', title: 'Request your child\'s medical, school, and therapy records', note: 'Records showing your involvement demonstrate engaged parenting.', tag: 'DOCUMENT' },
      { id: 'ci-p3-2', title: 'Compile a timeline of events from your perspective', note: 'A written timeline helps courts understand the context. Keep it factual and specific.', tag: 'DOCUMENT' },
      { id: 'ci-p3-3', title: 'Collect text messages, emails, and voicemails', note: 'Take screenshots with timestamps visible. Back up to cloud storage.', tag: 'DOCUMENT' },
      { id: 'ci-p3-4', title: 'Get written character reference letters — at least 3', note: 'References from professionals carry more weight (doctor, teacher, counsellor).', tag: 'DOCUMENT' },
      { id: 'ci-p3-5', title: 'Document your housing, employment, and support network', note: 'Stable housing, income, family support all factor into parental capacity assessments.', tag: 'DOCUMENT' },
      { id: 'ci-p3-6', title: 'Review any CAS affidavit line by line', note: 'CAS affidavits often contain opinion framed as fact. Your lawyer needs a line-by-line rebuttal.', tag: 'LEGAL' },
      { id: 'ci-p3-7', title: 'Identify any Charter violations', note: 'Unlawful entry, failure to provide reasons, etc. — document these for your lawyer.', tag: 'LEGAL' },
    ]
  },
  {
    id: 'phase4',
    icon: <Scale className="text-gold-lt" />,
    days: 'Days 26–35',
    title: 'Legal Strategy & Court Prep',
    description: 'If this is heading to court, you need to understand the process and be prepared. Even with a lawyer, the more you know, the better positioned you are.',
    items: [
      { id: 'ci-p4-1', title: 'Confirm your next court date and nature of appearance', note: 'Know if it\'s a status review, protection hearing, or motion. Each has different rules.', tag: 'LEGAL' },
      { id: 'ci-p4-2', title: 'Review all disclosure received from CAS', note: 'If something you know exists isn\'t in the disclosure, request it specifically in writing.', tag: 'LEGAL' },
      { id: 'ci-p4-3', title: 'Prepare your cross-examination questions', note: 'Your lawyer does the cross, but you know the facts they don\'t. Give your lawyer contradictions to explore.', tag: 'LEGAL' },
      { id: 'ci-p4-4', title: 'Draft your own affidavit with your lawyer', note: 'Your affidavit is your sworn statement to the court. It must be factual and address CAS concerns.', tag: 'DOCUMENT' },
      { id: 'ci-p4-5', title: 'Understand the access order or plan', note: 'Not showing up for scheduled access is used against you. If you can\'t make it, give advance written notice.', tag: 'IMPORTANT' },
      { id: 'ci-p4-6', title: 'Review the legal test for protection findings', note: 'Under CYFSA s.74, CAS must prove a child is likely to be in need of protection.', tag: 'LEGAL' },
    ],
    info: <span><strong>Key legal standard:</strong> Under CYFSA s.74(2), CAS must establish that the child is or is likely to be in need of protection on a balance of probabilities. You do not have to prove you\'re a perfect parent.</span>
  },
  {
    id: 'phase5',
    icon: <ShieldCheck className="text-green-lt" />,
    days: 'Days 36–45',
    title: 'Strategic Positioning',
    description: 'By now you\'ve built your foundation. These final days before the critical hearing window are about presenting the strongest version of yourself.',
    items: [
      { id: 'ci-p5-1', title: 'Complete any service plan requirements', note: 'Compliance with a service plan is one of the strongest things you can show a court.', tag: 'IMPORTANT' },
      { id: 'ci-p5-2', title: 'Prepare a written parenting capacity statement', note: 'A concrete, specific plan showing what you\'ve done and learned.', tag: 'DOCUMENT' },
      { id: 'ci-p5-3', title: 'Review all access visit notes', note: 'If CAS\'s notes don\'t reflect what actually happened, respond in writing within days.', tag: 'LEGAL' },
      { id: 'ci-p5-4', title: 'Have a final pre-hearing meeting with your lawyer', note: 'Don\'t go into a hearing with questions. Know the strategy and target outcome.', tag: 'IMPORTANT' },
      { id: 'ci-p5-5', title: 'Arrange childcare and time off work for your hearing', note: 'Confirm logistics two weeks out. Missing a hearing has serious consequences.', tag: 'IMPORTANT' },
      { id: 'ci-p5-6', title: 'Dress professionally and arrive 30 minutes early', note: 'First impressions in court matter. Be respectful to everyone — including CAS workers.', tag: 'IMPORTANT' },
    ],
    script: {
      label: 'Parenting capacity statement structure',
      text: '"I understand the concerns raised about [concern]. Since [date], I have taken these steps: [list actions]. I have completed [programs]. My support system includes [people]. My plan going forward is [plan]."'
    }
  },
  {
    id: 'phase6',
    icon: <ClipboardCheck className="text-blue-400" />,
    days: 'Ongoing',
    title: 'Long-Term Defense Foundation',
    description: 'The 45 days are a sprint. What you build after them is the marathon. CAS cases rarely end at Day 45 — protect yourself for the long run.',
    items: [
      { id: 'ci-p6-1', title: 'Keep ALL written communications with CAS', note: 'Create a dedicated email folder. Screenshot texts. Print and file paper letters.', tag: 'DOCUMENT' },
      { id: 'ci-p6-2', title: 'Never communicate with CAS by phone alone', note: 'Always follow up in writing: "As per our call today, I want to confirm..."', tag: 'DOCUMENT' },
      { id: 'ci-p6-3', title: 'Attend every access visit and court date', note: 'Consistency is evidence of parental commitment. Show up every single time.', tag: 'IMPORTANT' },
      { id: 'ci-p6-4', title: 'Know your court dates and file number', note: 'Set multiple phone reminders. "I forgot" is not a valid excuse in court.', tag: 'LEGAL' },
      { id: 'ci-p6-5', title: 'Connect with other Ontario parents', note: 'Find community and peer support. You are not alone in this.', tag: 'IMPORTANT' },
      { id: 'ci-p6-6', title: 'Protect your mental health', note: 'This is a marathon. Counselling is not a weakness — it\'s evidence of insight.', tag: 'IMPORTANT' },
    ]
  }
];

export const UNLOCK_CODE = 'PARENT45';
