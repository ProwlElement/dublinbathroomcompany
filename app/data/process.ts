import type { ProcessStep } from '~/types'

// Condensed 4-step version for the home page
export const homeProcess: ProcessStep[] = [
  {
    step: '01',
    title: 'Consultation',
    description:
      'We visit your home, listen to how you live and talk through ideas, budget and what’s realistic for your space.',
    icon: 'chat',
  },
  {
    step: '02',
    title: 'Design & Quote',
    description:
      'You receive a considered design, 3D visuals and a clear, fixed written quote — with no obligation to proceed.',
    icon: 'pencil',
  },
  {
    step: '03',
    title: 'Installation',
    description:
      'Our settled Dublin team carries out the work to schedule, keeping things tidy and keeping you updated throughout.',
    icon: 'tools',
  },
  {
    step: '04',
    title: 'Final Handover',
    description:
      'We walk you through everything, hand over care guidance and leave your new bathroom spotless and ready to enjoy.',
    icon: 'check',
  },
]

// Full 6-step journey for the dedicated Process page
export const fullProcess: ProcessStep[] = [
  {
    step: '01',
    title: 'Consultation',
    description:
      'A relaxed, no-pressure chat in your home. We talk through your goals, must-haves, budget and timing so we understand the brief before anything else.',
    icon: 'chat',
  },
  {
    step: '02',
    title: 'Survey',
    description:
      'A detailed technical survey — measurements, plumbing, electrics and any structural quirks — so the design and the quote are accurate from day one.',
    icon: 'ruler',
  },
  {
    step: '03',
    title: 'Design',
    description:
      'We turn the brief into a layout and mood, selecting tiles, sanitaryware and finishes together and presenting it as clear 3D visuals.',
    icon: 'pencil',
  },
  {
    step: '04',
    title: 'Quotation',
    description:
      'You receive a fully itemised, fixed-price quote. Everything is in writing — materials, labour and timeline — with no hidden extras.',
    icon: 'tag',
  },
  {
    step: '05',
    title: 'Installation',
    description:
      'Your dedicated project manager coordinates every trade. We protect your home, work cleanly and keep you informed at each milestone.',
    icon: 'tools',
  },
  {
    step: '06',
    title: 'Completion',
    description:
      'A thorough snag and final clean, a walkthrough of your new bathroom, aftercare guidance and our workmanship guarantee in writing.',
    icon: 'check',
  },
]
