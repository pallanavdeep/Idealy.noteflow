import {
  EditorAIActionKey,
  FolderItem,
  NoteAIFeedback,
  NoteItem,
  NoteType,
  NotificationItem,
  ProjectBoard,
  UserProfile,
} from '../types/thinkspace';

export const ASSETS = {
  alexAvatar: '/src/assets/images/avatar_alex_1795704814593.jpg',
  mayaAvatar: '/src/assets/images/avatar_maya_1795704814369.jpg',
  marcusAvatar: '/src/assets/images/avatar_marcus_1795704815080.jpg',
  elenaAvatar: '/src/assets/images/avatar_elena_1795704815252.jpg',
  noteCover: '/src/assets/images/note_cover_architecture_1795704815767.jpg',
};

export const INITIAL_USER: UserProfile = {
  name: 'Alex Rivera',
  firstName: 'Alex',
  role: 'Founder & Product Builder',
  email: 'alex@thinkspace.studio',
  location: 'San Francisco, CA',
  bio: 'Building calm creative software and exploring early-stage product concepts. Using Thinkspace to shape raw sparks into clear business plans and shippable launches.',
  avatar: ASSETS.alexAvatar,
};

export const INITIAL_FOLDERS: FolderItem[] = [
  { id: 'f-ventures', name: 'Business Ventures', color: '#ec4899', isExpanded: true },
  { id: 'f-product', name: 'Product & Launches', color: '#db2777', isExpanded: true },
  { id: 'f-creative', name: 'Essays & Positioning', color: '#3b82f6', isExpanded: false },
  { id: 'f-sparks', name: 'Brainstorms', color: '#f472b6', isExpanded: false },
];

export const INITIAL_NOTES: NoteItem[] = [
  {
    id: 'n-spatial-canvas',
    title: 'Q4 Spatial Canvas Launch Plan',
    folderId: 'f-product',
    projectId: 'b-launch',
    category: 'Project Plan',
    noteType: 'project',
    colorDot: '#db2777',
    updatedAt: '14m ago',
    createdAt: 'Nov 22, 2026',
    isFavorite: true,
    isPinned: true,
    ideasDevelopedCount: 4,
    preview:
      'Unifying distraction-free writing with structured project boards so founders move from rough spark to execution in one calm workspace.',
    blocks: [
      {
        id: 'b-1',
        type: 'heading1',
        content: 'Core Objective: Calm Capture Meets Structured Execution',
      },
      {
        id: 'b-2',
        type: 'paragraph',
        content:
          'Most tools force creators to choose between an unstructured scratchpad and a rigid kanban board too early. Our Q4 launch bridges raw idea capture directly to actionable project milestones.',
      },
      {
        id: 'b-3',
        type: 'quote',
        content:
          'Great creative tools stay quiet during the messy first ten minutes of thinking, then introduce structure the moment patterns emerge.',
      },
      {
        id: 'b-4',
        type: 'heading2',
        content: 'Key Launch Milestones',
      },
      {
        id: 'b-5',
        type: 'checklist',
        checked: true,
        content: 'Finalize block schema supporting inline formatting, slash menus, and live AI feedback.',
      },
      {
        id: 'b-6',
        type: 'checklist',
        checked: true,
        content: 'Establish 160ms transition budget for sidebar collapse and contextual AI drawer.',
      },
      {
        id: 'b-7',
        type: 'checklist',
        checked: false,
        content: 'Prototype one-click promotion from note checklists to board task cards.',
      },
      {
        id: 'b-8',
        type: 'image',
        content: 'Studio desk visual benchmark for daylight surface hierarchy',
        imageUrl: ASSETS.noteCover,
        imageCaption: 'Visual direction benchmark: natural light, clean surface hierarchy, tactile focus.',
      },
    ],
  },
  {
    id: 'n-revenue-radar',
    title: 'Micro-SaaS Subscription & Churn Radar',
    folderId: 'f-ventures',
    projectId: 'b-launch',
    category: 'Business Idea',
    noteType: 'business',
    colorDot: '#ec4899',
    updatedAt: '42m ago',
    createdAt: 'Nov 25, 2026',
    isFavorite: true,
    isPinned: true,
    isBrainstorm: true,
    ideasDevelopedCount: 3,
    preview:
      'A lightweight alert layer for solo founders that catches failed renewals, seat downgrades, and high-intent upgrade signals in Slack.',
    blocks: [
      {
        id: 'b-10',
        type: 'heading1',
        content: 'Concept: Early Warning Signals for Indie SaaS Founders',
      },
      {
        id: 'b-11',
        type: 'paragraph',
        content:
          'Solo founders running $5k–$40k MRR products rarely check full analytics dashboards every day. Instead, they miss quiet warning signs like stalled team invites or expiring cards until revenue drops.',
      },
      {
        id: 'b-12',
        type: 'paragraph',
        content:
          'We could connect directly to Stripe webhooks and send one calm daily digest highlighting accounts at risk plus suggested founder outreach drafts.',
      },
      {
        id: 'b-13',
        type: 'checklist',
        checked: false,
        content: 'Interview 6 indie founders about their current churn recovery workflow.',
      },
    ],
  },
  {
    id: 'n-creator-flywheel',
    title: 'Solo Creator Launch Playbook',
    folderId: 'f-ventures',
    projectId: 'b-pilot',
    category: 'Brainstorm',
    noteType: 'brainstorm',
    colorDot: '#f472b6',
    updatedAt: '2h ago',
    createdAt: 'Nov 24, 2026',
    isFavorite: false,
    isBrainstorm: true,
    ideasDevelopedCount: 2,
    preview:
      'Turning rough solo sparks into clear milestones, launch checklists, and repeatable weekly shipping loops.',
    blocks: [
      {
        id: 'b-40',
        type: 'heading1',
        content: 'From Solo Spark to Shippable Release',
      },
      {
        id: 'b-41',
        type: 'paragraph',
        content:
          'Builders rarely stall because they lack initial ideas—they stall when a rough spark never gets broken into small, concrete next steps. Structuring notes beside active project boards keeps momentum steady.',
      },
      {
        id: 'b-42',
        type: 'checklist',
        checked: true,
        content: 'Define clear project milestones with realistic weekly scope.',
      },
      {
        id: 'b-43',
        type: 'checklist',
        checked: false,
        content: 'Link draft notes directly to active board tasks.',
      },
    ],
  },
  {
    id: 'n-calm-manifesto',
    title: 'Essay: Why Creative Software Should Feel Calm',
    folderId: 'f-creative',
    projectId: 'b-design-sys',
    category: 'Creative Writing',
    noteType: 'creative',
    colorDot: '#3b82f6',
    updatedAt: 'Yesterday',
    createdAt: 'Nov 20, 2026',
    isFavorite: true,
    ideasDevelopedCount: 2,
    preview:
      'Exploring why visual restraint, warm whitespace, and thoughtful AI timing outperform noisy dashboards for deep creative work.',
    blocks: [
      {
        id: 'b-30',
        type: 'heading1',
        content: 'The Noise Tax on Original Thinking',
      },
      {
        id: 'b-31',
        type: 'paragraph',
        content:
          'Every unnecessary badge, modal, and notification badge steals a fraction of working memory from the idea you are trying to articulate. Software for thinkers should feel like stepping into a quiet studio at 7 a.m.',
      },
      {
        id: 'b-32',
        type: 'quote',
        content:
          'Clarity is rarely achieved by adding more widgets; it comes from honoring the blank space around a single strong sentence.',
      },
    ],
  },
  {
    id: 'n-onboarding-voice',
    title: 'Voice Spark: Zero-Friction First Minute',
    folderId: 'f-sparks',
    projectId: 'b-launch',
    category: 'Brainstorm',
    noteType: 'brainstorm',
    colorDot: '#e11d48',
    updatedAt: '2d ago',
    createdAt: 'Nov 19, 2026',
    isFavorite: false,
    isBrainstorm: true,
    ideasDevelopedCount: 1,
    preview:
      'Voice memo notes from founder interviews: builders prefer dictating messy fragments while walking and structuring them later.',
    blocks: [
      {
        id: 'b-20',
        type: 'heading1',
        content: 'Capture Patterns from Founder Conversations',
      },
      {
        id: 'b-21',
        type: 'paragraph',
        content:
          'Six out of eight builders noted they capture their strongest product insights away from their desk. A fast voice-to-note flow that turns spoken rambling into clean bullet points removes the biggest barrier to daily ideation.',
      },
      {
        id: 'b-22',
        type: 'bullet',
        content: 'Never block the first thought behind mandatory folder setup.',
      },
      {
        id: 'b-23',
        type: 'bullet',
        content: 'Keep AI feedback supportive and optional while typing.',
      },
    ],
  },
];

export const INITIAL_BOARDS: ProjectBoard[] = [
  {
    id: 'b-launch',
    name: 'Thinkspace 2.0 Launch',
    description:
      'Flagship release uniting distraction-free writing, context-aware AI refinement, and voice-to-note capture.',
    category: 'Product Release',
    accentColor: '#ec4899',
    needsAttention: true,
    attentionNote: '2 launch-critical UI tasks in progress ahead of Friday milestone.',
    linkedNoteIds: ['n-spatial-canvas', 'n-revenue-radar'],
    tasks: [
      {
        id: 't-1',
        title: 'Slash-command menu keyboard navigation',
        description: 'Support arrow keys, Escape dismissal, and instant block type conversion.',
        status: 'completed',
        category: 'Editor',
        priority: 'High',
        assigneeName: 'Alex Rivera',
        assigneeAvatar: ASSETS.alexAvatar,
        dueDate: 'Nov 24',
        linkedNoteId: 'n-spatial-canvas',
      },
      {
        id: 't-2',
        title: 'Contextual inline AI suggestions',
        description: 'Surface unobtrusive writing & strategy prompts next to active idea blocks.',
        status: 'in-progress',
        category: 'AI Workspace',
        priority: 'High',
        assigneeName: 'Maya Lin',
        assigneeAvatar: ASSETS.mayaAvatar,
        dueDate: 'Nov 28',
        linkedNoteId: 'n-spatial-canvas',
      },
      {
        id: 't-3',
        title: 'Voice capture waveform & transcript polish',
        description: 'Add pause/resume timing and one-click insertion into current draft.',
        status: 'in-progress',
        category: 'Voice',
        priority: 'Medium',
        assigneeName: 'Marcus Vance',
        assigneeAvatar: ASSETS.marcusAvatar,
        dueDate: 'Nov 30',
        linkedNoteId: 'n-onboarding-voice',
      },
      {
        id: 't-4',
        title: 'Interactive founder demo walkthrough',
        description: 'Record 60-second showcase highlighting Idea Workspace to Note promotion.',
        status: 'planning',
        category: 'Launch',
        priority: 'High',
        assigneeName: 'Elena Rostova',
        assigneeAvatar: ASSETS.elenaAvatar,
        dueDate: 'Dec 02',
      },
      {
        id: 't-5',
        title: 'Markdown & investor memo export',
        description: 'One-click clean formatting for sharing product memos externally.',
        status: 'ideas',
        category: 'Sharing',
        priority: 'Medium',
        assigneeName: 'Marcus Vance',
        assigneeAvatar: ASSETS.marcusAvatar,
        dueDate: 'Dec 10',
      },
    ],
  },
  {
    id: 'b-design-sys',
    name: 'Editorial Design System',
    description:
      'Dual-theme surface hierarchy, typography scale, and calm component primitives across desktop and mobile.',
    category: 'Design Systems',
    accentColor: '#d97706',
    needsAttention: false,
    linkedNoteIds: ['n-calm-manifesto'],
    tasks: [
      {
        id: 't-6',
        title: 'Light & dark surface contrast audit',
        description: 'Verify WCAG AA readability across all muted metadata and editor surfaces.',
        status: 'completed',
        category: 'Accessibility',
        priority: 'High',
        assigneeName: 'Maya Lin',
        assigneeAvatar: ASSETS.mayaAvatar,
        dueDate: 'Nov 21',
        linkedNoteId: 'n-calm-manifesto',
      },
      {
        id: 't-7',
        title: 'Customizable workspace accent presets',
        description: 'Support Indigo, Violet, Cobalt, Emerald, and Rose CSS custom properties.',
        status: 'completed',
        category: 'Theming',
        priority: 'Medium',
        assigneeName: 'Alex Rivera',
        assigneeAvatar: ASSETS.alexAvatar,
        dueDate: 'Nov 25',
      },
      {
        id: 't-8',
        title: 'Responsive drawer choreography for tablet',
        description: 'Ensure left navigation and AI feedback panel collapse gracefully below 1024px.',
        status: 'planning',
        category: 'Layout',
        priority: 'High',
        assigneeName: 'Maya Lin',
        assigneeAvatar: ASSETS.mayaAvatar,
        dueDate: 'Dec 01',
      },
    ],
  },
  {
    id: 'b-pilot',
    name: 'Creator Discovery Pilot',
    description:
      'Testing lighter creative workflows, voice-to-note capture, and focused weekly shipping routines.',
    category: 'Product',
    accentColor: '#db2777',
    needsAttention: true,
    attentionNote: 'Waiting on final beta checklist review before opening pilot.',
    linkedNoteIds: ['n-creator-flywheel'],
    tasks: [
      {
        id: 't-9',
        title: 'Curate 12 starter launch playbook concepts',
        description: 'Prepare clear project templates across indie SaaS, design tools, and hardware.',
        status: 'in-progress',
        category: 'Curation',
        priority: 'High',
        assigneeName: 'Elena Rostova',
        assigneeAvatar: ASSETS.elenaAvatar,
        dueDate: 'Nov 29',
        linkedNoteId: 'n-creator-flywheel',
      },
      {
        id: 't-10',
        title: 'Voice-to-board quick capture flow',
        description: 'Seamless conversion from spoken notes into project tasks.',
        status: 'ideas',
        category: 'Workflow',
        priority: 'Medium',
        assigneeName: 'Elena Rostova',
        assigneeAvatar: ASSETS.elenaAvatar,
        dueDate: 'Dec 06',
      },
    ],
  },
];

export function detectNoteType(title: string, bodyText: string, fallback: NoteType = 'brainstorm'): NoteType {
  const combined = `${title} ${bodyText}`.toLowerCase();
  if (
    /revenue|mrr|saas|pricing|market|customer|business|startup|monetiz|stripe|subscription|b2b|competitor/.test(
      combined
    )
  ) {
    return 'business';
  }
  if (/launch|milestone|roadmap|deadline|sprint|phase|plan|deliverable|schedule|objective|task/.test(combined)) {
    return 'project';
  }
  if (/essay|story|manifesto|narrative|draft|chapter|tone|prose|voice|writing|article/.test(combined)) {
    return 'creative';
  }
  return fallback;
}

export function analyzeNoteWithAI(note: NoteItem, overrideType?: NoteType): NoteAIFeedback {
  const fullText = note.blocks.map((b) => b.content).join('\n').trim();
  const detectedType = overrideType || detectNoteType(note.title, fullText, note.noteType || 'brainstorm');
  const lower = fullText.toLowerCase();

  const firstParagraph = note.blocks.find((b) => b.type === 'paragraph' && b.content.trim().length > 15);
  const targetBlockId = firstParagraph?.id || note.blocks[0]?.id || 'b-1';

  // Extract a meaningful phrase from the user's actual text to make feedback feel grounded
  const words = fullText.split(/\s+/).filter((w) => w.length > 4);
  const keyTopic = words.slice(0, 5).join(' ').replace(/[.,!?]/g, '') || note.title || 'this concept';

  if (detectedType === 'business') {
    const hasPricing = /price|pricing|tier|\$|month|subscription|revenue/.test(lower);
    const hasAudience = /founder|customer|segment|team|designer|buyer|audience|user/.test(lower);
    const hasDifferentiation = /unlike|different|competitor|alternative|instead|unique/.test(lower);

    return {
      noteId: note.id,
      detectedType: 'business',
      initialFeedback: [
        `Your core value proposition in "${note.title || 'this venture note'}" is focused and commercially grounded.`,
        hasAudience
          ? 'You clearly point toward a specific buyer pain point rather than building for everyone.'
          : 'You have identified a timely operational friction worth solving.',
      ],
      areasForImprovement: [
        hasAudience
          ? 'Consider narrowing your initial beachhead segment even further so early outreach is unmistakable.'
          : 'You could clarify who your exact primary customer segment is and what triggers them to look for a solution.',
        hasPricing
          ? 'Your monetization direction is present, though unit economics and willingness-to-pay still need validation.'
          : 'Pricing and business model mechanics are missing—define whether this starts as a subscription, usage fee, or paid pilot.',
        hasDifferentiation
          ? 'Make sure your differentiation is verifiable in the first 30 seconds of a product demo.'
          : 'Consider explaining what makes this approach meaningfully better than spreadsheets or existing incumbents.',
      ],
      suggestionsToConsider: [
        'Write a crisp one-sentence positioning statement: "For [target buyer] who struggle with [pain], [product] delivers [outcome]."',
        'Identify 3 measurable ROI or time-saved metrics a customer sees in week one.',
        'Outline the leanest possible concierge MVP you could test manually with 5 early customers before writing full automation.',
      ],
      nextSteps: [
        'List 5 specific founders or operators who match your target profile for 15-minute discovery calls.',
        'Draft a 1-page landing summary with a single clear call-to-action to test conversion interest.',
        'Map your top 2 competitors and note the gap neither addresses well.',
      ],
      questionsToThinkAbout: [
        `If a customer could only use one capability around "${keyTopic}", which part would they happily pay for tomorrow?`,
        'What is the biggest reason a prospect might stay with their current workaround instead of switching?',
        'How will your first 20 paying users discover this without paid ads?',
      ],
      inlineSuggestion: {
        id: `inl-${note.id}`,
        targetBlockId,
        text: hasAudience
          ? 'AI Suggestion: Consider quantifying the cost of this problem and how your pricing captures a fraction of that value.'
          : 'AI Suggestion: Consider identifying your primary customer segment and why existing alternatives fall short.',
        rationale:
          'Investors and early users immediately look for a sharp buyer definition paired with a concrete alternative they are replacing.',
        applyContent:
          'Target Segment & Differentiation: Built specifically for independent product teams ($5k–$50k MRR) replacing fragmented spreadsheets with proactive, single-click workflows.',
      },
      lastAnalyzedCharCount: fullText.length,
      updatedLabel: 'Updated just now',
    };
  }

  if (detectedType === 'project') {
    const hasChecklist = note.blocks.some((b) => b.type === 'checklist');
    const hasTimeline = /week|friday|nov|dec|q4|deadline|date|day/.test(lower);

    return {
      noteId: note.id,
      detectedType: 'project',
      initialFeedback: [
        `The strategic objective in "${note.title || 'your project plan'}" is clear and easy to rally collaborators around.`,
        hasChecklist
          ? 'Breaking work into tangible checklist milestones gives the plan strong execution momentum.'
          : 'Your narrative frames the "why" effectively before diving into logistics.',
      ],
      areasForImprovement: [
        hasTimeline
          ? 'Dependencies between milestones could be sequenced more explicitly so bottlenecks surface early.'
          : 'Adding target dates or sprint checkpoints will help convert intentions into firm commitments.',
        'Define clear ownership and a "definition of done" for the riskiest deliverable.',
        'This section could benefit from noting what is explicitly out of scope for this release.',
      ],
      suggestionsToConsider: [
        'Group tasks into Must-Have for launch vs. Fast-Follow enhancements to protect your timeline.',
        'Link this plan directly to a Thinkspace Board so completed checklists stay visible to collaborators.',
        'Add a short Risk Mitigation block covering the single biggest technical or design unknown.',
      ],
      nextSteps: [
        'Assign a target completion date to the next unstarted milestone.',
        'Identify which teammate or collaborator needs to review the current draft first.',
        'Promote the top 3 checklist items onto your active Project Board.',
      ],
      questionsToThinkAbout: [
        'If you had to ship this in half the time, which two deliverables would remain non-negotiable?',
        'Where is the highest risk of scope creep hiding inside this plan?',
        'How will you measure whether this milestone succeeded 14 days after launch?',
      ],
      inlineSuggestion: {
        id: `inl-${note.id}`,
        targetBlockId,
        text: 'AI Suggestion: Add an explicit "Out of Scope" boundary and target ship date to keep execution focused.',
        rationale:
          'Defining what you are intentionally deferring prevents mid-sprint drift and aligns collaborators on the same finish line.',
        applyContent:
          'Scope Guardrail: Focus exclusively on core workflow reliability for v1; defer secondary customization settings to the fast-follow release.',
      },
      lastAnalyzedCharCount: fullText.length,
      updatedLabel: 'Updated just now',
    };
  }

  if (detectedType === 'creative') {
    return {
      noteId: note.id,
      detectedType: 'creative',
      initialFeedback: [
        `Your voice in "${note.title || 'this piece'}" has genuine conviction and a memorable opening cadence.`,
        'The central metaphor creates strong visual clarity without relying on clichés.',
      ],
      areasForImprovement: [
        'Adding one concrete, lived scene or specific example will ground the abstract thesis.',
        'Tighten transitions between your opening hook and your core takeaway so momentum never dips.',
        'Consider varying sentence length in the middle paragraph to sharpen rhythm.',
      ],
      suggestionsToConsider: [
        'Open with a provocative tension or relatable moment before stating your main principle.',
        'Pull your strongest single sentence into a standalone quote block to anchor the reader.',
        'End with an invitation or memorable question that lingers after the final line.',
      ],
      nextSteps: [
        'Draft two alternative headlines—one poetic, one ultra-direct—and compare emotional pull.',
        'Read the opening paragraph aloud to trim any redundant filler words.',
        'Share an early excerpt with trusted peers to see which line resonates most.',
      ],
      questionsToThinkAbout: [
        'What is the single belief you want the reader to reconsider after reading this?',
        'Which concrete detail from real experience proves this point better than an explanation?',
        'If this essay were cut by 25%, which core thread would become even stronger?',
      ],
      inlineSuggestion: {
        id: `inl-${note.id}`,
        targetBlockId,
        text: 'AI Suggestion: Ground this paragraph with a specific 2-sentence real-world scenario to heighten contrast.',
        rationale:
          'Pairing conceptual prose with a concrete moment dramatically increases reader retention and emotional resonance.',
        applyContent:
          'For example, picture opening a workspace at 7:00 a.m. with a single clear thought—only to lose focus navigating five popups before writing a single word.',
      },
      lastAnalyzedCharCount: fullText.length,
      updatedLabel: 'Updated just now',
    };
  }

  // General Brainstorming
  return {
    noteId: note.id,
    detectedType: 'brainstorm',
    initialFeedback: [
      'This is a promising starting point with clear creative energy.',
      `The thread around "${keyTopic}" connects naturally to wider collaboration and product opportunities.`,
    ],
    areasForImprovement: [
      'The core idea is still broad—anchoring it around one specific use case will make it easier to test.',
      'Separate raw observations from concrete hypotheses so patterns stand out faster.',
      'Consider capturing what makes this timing uniquely favorable right now.',
    ],
    suggestionsToConsider: [
      'Cluster related fragments under 2–3 clear subheadings: Problem, Mechanism, and Wildcard Angles.',
      'Try an inversion exercise: ask what happens if the opposite assumption were true.',
      'Turn the most surprising sentence here into a quick discussion prompt to gather outside perspectives.',
    ],
    nextSteps: [
      'Highlight the single strongest angle and expand it into a 3-bullet hypothesis.',
      'Convert any lingering unknowns into a short checklist for this week.',
      'Link this brainstorm to an existing project board or spin up a fresh concept note.',
    ],
    questionsToThinkAbout: [
      'What would this look like if it were ten times simpler for a first-time user?',
      'Who else cares deeply about this problem and might collaborate on an early experiment?',
      'What small 48-hour prototype would prove or disprove the core assumption?',
    ],
    inlineSuggestion: {
      id: `inl-${note.id}`,
      targetBlockId,
      text: 'AI Suggestion: Group your strongest angle into a clear hypothesis and test criteria below.',
      rationale:
        'Moving from open-ended brainstorming to a testable hypothesis makes it easy to revisit this note with fresh momentum.',
      applyContent:
        'Hypothesis to Test: If creators can capture an unedited spark and receive structured refinement in under 30 seconds, daily idea follow-through increases significantly.',
    },
    lastAnalyzedCharCount: fullText.length,
    updatedLabel: 'Updated just now',
  };
}

export function generateEditorAIActionResponse(
  actionKey: EditorAIActionKey,
  note: NoteItem,
  detectedType: NoteType,
  selectedBlockContent?: string,
  customQuestion?: string
): string {
  const fullText = note.blocks.map((b) => b.content).join('\n').trim();
  const focusExcerpt = (selectedBlockContent || note.blocks.find((b) => b.content.trim())?.content || note.title)
    .slice(0, 140)
    .trim();

  switch (actionKey) {
    case 'improve':
      return `Improved phrasing based on "${focusExcerpt}":\n\n"By pairing distraction-free writing with proactive thought refinement, creators move seamlessly from an unformed spark to a clear, testable plan—keeping original intent intact while sharpening structure and clarity."`;
    case 'expand':
      return `Expanded Concept (${detectedType === 'business' ? 'Venture Lens' : 'Creative Depth'}):\n\n1. Why It Matters Now: "${note.title}" addresses a real bottleneck where momentum gets lost between initial inspiration and structured execution.\n\n2. Concrete Mechanism: Start with a focused 1-step experience around "${focusExcerpt}", then layer lightweight structure—target audience, key differentiator, and immediate next actions—right alongside the draft.\n\n3. Potential Upside: Lowering friction at the point of thought capture turns fleeting sparks into durable projects.`;
    case 'organize':
      return `Suggested Section Structure for "${note.title}":\n\n• 1. Core Thesis — ${focusExcerpt || 'Define the primary insight in 2 sentences.'}\n• 2. Target Audience / Scope — Clarify who benefits most and what is intentionally out of scope.\n• 3. Key Pillars & Proof Points — Group supporting bullets and examples together.\n• 4. Immediate Next Steps — 3 concrete checklist items to execute this week.`;
    case 'challenge':
      return `Constructive Challenge for "${note.title}":\n\n• Assumption Check: Are users actually feeling enough friction here to change their existing habit?\n• Complexity Risk: Keeping the workflow lightweight is harder than adding features—guard against overloading the first experience.\n• Missing Evidence: Add 1–2 concrete observations, metrics, or customer quotes to validate "${focusExcerpt}".`;
    case 'next-steps':
      return `Actionable Next Steps:\n\n[ ] Distill "${note.title}" into a 3-sentence summary for peer feedback.\n[ ] Validate the core assumption around "${focusExcerpt.slice(0, 60)}" with 3 target users.\n[ ] Move the highest-impact deliverable onto your active Project Board with a Friday check-in.`;
    case 'ask':
    default:
      return `Regarding "${customQuestion || 'your note'}":\n\nLooking at "${note.title}" (${fullText.length} chars), your strongest leverage comes from clarifying the exact outcome for the reader or user first. Tighten "${focusExcerpt.slice(0, 70)}" into a direct claim, then back it up with one concrete next step or example.`;
  }
}

export const INITIAL_NOTIFICATIONS: NotificationItem[] = [
  {
    id: 'not-1',
    type: 'invite',
    title: 'Workspace Review Ready',
    body: 'Maya Lin reviewed "Q4 Spatial Canvas Launch Plan" and marked 2 design tasks ready.',
    time: '12m ago',
    read: false,
    avatar: ASSETS.mayaAvatar,
  },
  {
    id: 'not-2',
    type: 'comment',
    title: 'New comment on your project',
    body: 'Marcus Vance commented on "Q4 Spatial Canvas Launch Plan".',
    time: '1h ago',
    read: false,
    avatar: ASSETS.marcusAvatar,
  },
  {
    id: 'not-3',
    type: 'project',
    title: 'Board task moved to Completed',
    body: '"Light & dark surface contrast audit" was marked complete in Editorial Design System.',
    time: '3h ago',
    read: true,
    avatar: ASSETS.mayaAvatar,
  },
];

export const WEEKLY_ACTIVITY = [
  { day: 'Mon', label: 'M', notes: 2, active: true },
  { day: 'Tue', label: 'T', notes: 3, active: true },
  { day: 'Wed', label: 'W', notes: 1, active: true },
  { day: 'Thu', label: 'T', notes: 4, active: true },
  { day: 'Fri', label: 'F', notes: 2, active: true },
  { day: 'Sat', label: 'S', notes: 1, active: true },
  { day: 'Sun', label: 'S', notes: 0, active: false },
];

export const HEATMAP_WEEKS: number[][] = [
  [1, 2, 0, 2, 3, 1, 0],
  [2, 3, 2, 1, 2, 0, 1],
  [0, 1, 2, 3, 2, 1, 0],
  [2, 2, 3, 4, 2, 1, 1],
  [1, 3, 2, 2, 3, 0, 0],
  [3, 2, 4, 3, 2, 1, 1],
  [2, 1, 2, 3, 4, 2, 0],
  [1, 2, 3, 2, 2, 1, 1],
  [2, 3, 3, 4, 3, 2, 0],
  [3, 4, 2, 3, 3, 1, 1],
  [2, 3, 4, 3, 2, 2, 1],
  [2, 3, 1, 4, 2, 1, 0],
];
