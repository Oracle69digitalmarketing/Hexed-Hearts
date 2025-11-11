import { Scene, TimelineTask, Tool, Character, Act } from './types';

export const CHARACTERS: Character[] = [
  { name: 'Eli', description: 'A young man deeply in love, who falls victim to a magical enchantment.' },
  { name: 'Mira', description: 'Eli\'s devoted partner, who must fight magic and deception to save him.' },
  { name: 'Liora', description: 'A powerful witch whose obsession drives her to manipulate and control Eli.' },
  { name: 'The Sage', description: 'A wise figure who guides Mira on her quest to break Liora\'s spell.' },
];

export const NARRATIVE_ARC: Act[] = [
    { title: 'Act I — Love and Intrusion', points: ['Eli and Mira are in love; Liora becomes obsessed.', 'Liora casts an enchantment, causing Eli to become distant.', 'Mira senses the change and confronts Eli.'] },
    { title: 'Act II — Betrayal and Awakening', points: ['Mira seeks a sage’s advice to uncover Liora’s spell.', 'Counter-ritual briefly restores Eli’s clarity.', 'They attempt to escape, prompting Liora’s violent reaction.'] },
    { title: 'Act III — Transformation and Imprisonment', points: ['Eli is transformed into a raven; Mira breaks his cage.', 'Liora captures Mira inside a magical glass globe.'] },
    { title: 'Act IV — The Final Choice', points: ['Eli must choose between love and freedom.', 'Climactic confrontation between Eli (raven), Mira, and Liora.', 'Resolution: Eli chooses Mira; love triumphs through sacrifice.'] },
];

export const SCENES: Scene[] = [
    {
        id: '1', title: 'Pure Love in Meadow', duration: '~6s',
        visuals: 'Dreamina: couple in meadow, glowing flowers',
        audio: 'Romantic music, warm dialogue',
        transitions: 'Light bloom, slow pan',
        dialogue: [
            { character: 'Mira', line: "Promise me, Eli. No matter what happens… we stay together." },
            { character: 'Eli', line: "Always. You’re my heart, Mira." },
        ],
        dreaminaPrompt: 'Cartoon-style romantic couple in sunlit meadow, glowing flowers, warm lighting, gentle breeze',
    },
    {
        id: '2', title: 'Liora Watches', duration: '~6s',
        visuals: 'Dreamina: witch in misty forest',
        audio: 'Whispered spell, eerie music',
        transitions: 'Fade-in, magical shimmer',
        dialogue: [{ character: 'Liora', line: "He smiles for her… but he will burn for me." }],
        dreaminaPrompt: 'Stylized cartoon witch in misty forest, glowing eyes, magical aura',
    },
    {
        id: '3', title: 'The Change', duration: '~5s',
        visuals: 'Dreamina: village street, Eli cold, Mira worried',
        audio: 'Dialogue tension, subtle magical hum',
        transitions: 'Quick cut, soft blur',
        dialogue: [
            { character: 'Mira', line: "Eli? You’ve been… distant. What’s wrong?" },
            { character: 'Eli', line: "I don’t know what you mean. Maybe you’re imagining things." },
            { character: 'Mira', line: "No. This isn’t you. Something’s wrong." },
        ],
        dreaminaPrompt: 'Village street, Eli distant, Mira worried, subtle magical shimmer, twilight',
    },
    {
        id: '3.5', title: 'Mira Seeks the Truth', duration: '~6s',
        visuals: 'Dreamina: forest hut, glowing runes, wise sage',
        audio: 'Dialogue: Mira + Sage, mystical ambient',
        transitions: 'Fade-in, soft magical glow',
        dialogue: [
            { character: 'Mira', line: "He’s not the same. His eyes… they don’t see me anymore." },
            { character: 'Sage', line: "The heart can be stolen, child. Not by love… but by magic." },
            { character: 'Mira', line: "Can I bring him back?" },
            { character: 'Sage', line: "Only if your love is stronger than her spell. But beware — the witch does not lose gently." },
        ],
        dreaminaPrompt: 'Ancient forest hut, glowing runes, wise sage, Mira worried, soft magical lighting',
    },
    {
        id: '4', title: 'Awakening', duration: '~6s',
        visuals: 'Dreamina: ritual scene, swirling light',
        audio: 'Emotional score, Eli’s vow',
        transitions: 'Light burst, slow zoom',
        dialogue: [
            { character: 'Mira', line: "Let truth break the veil… let love find its voice." },
            { character: 'Eli', line: "Mira… what have I done? I remember now. I love you. I never stopped." },
        ],
        dreaminaPrompt: 'Ritual scene, candlelight, swirling light, emotional expressions',
    },
    {
        id: '5', title: 'Liora’s Wrath', duration: '~6s',
        visuals: 'Dreamina: magical explosion, raven transformation',
        audio: 'Thunder, dramatic swell',
        transitions: 'Flash cut, particle burst',
        dialogue: [{ character: 'Liora', line: "You dare defy me? Then fly, little bird — and never speak again!" }],
        dreaminaPrompt: 'Witch casting violent spell, magical explosion, Eli transforms into raven mid-air',
    },
    {
        id: '6', title: 'Mira’s Rescue', duration: '~6s',
        visuals: 'Dreamina: Mira breaking cage, raven escapes',
        audio: 'Triumphant music, emotional voiceover',
        transitions: 'Motion blur, magical particles',
        dialogue: [{ character: 'Mira', line: "I’ll find you, Eli. No spell can cage our love." }],
        dreaminaPrompt: 'Mira breaking magical cage with glowing crystal, raven flying out, forest backdrop',
    },
    {
        id: '7', title: 'Mira Captured', duration: '~6s',
        visuals: 'Dreamina: Liora holding globe with Mira inside',
        audio: 'Liora’s taunt, eerie music',
        transitions: 'Lens flare, shimmer effect',
        dialogue: [{ character: 'Liora', line: "So brave… so foolish. Now you’ll sparkle forever, my little gem." }],
        dreaminaPrompt: 'Liora holding glowing glass globe with Mira trapped inside, magical lair',
    },
    {
        id: '8', title: 'The Escape', duration: '~6s',
        visuals: 'Dreamina: stormy skies, raven carrying globe',
        audio: 'Wind rush, tense score',
        transitions: 'Fast pan, cloud motion',
        dialogue: [{ character: 'Eli', line: "I couldn’t speak… but I could still fly. I carried her — my heart in glass." }],
        dreaminaPrompt: 'Raven flying through stormy skies carrying glass globe, magical beams',
    },
    {
        id: '9', title: 'The Final Choice', duration: '~6s',
        visuals: 'Dreamina: magical barrier, glowing rose, standoff',
        audio: 'Dialogue: “I choose her…”',
        transitions: 'Vignette, slow zoom',
        dialogue: [
            { character: 'Liora', line: "Choose, Eli. Stay with me, and she lives. Refuse… and she shatters." },
            { character: 'Eli', line: "I choose her. Even if it breaks me." },
        ],
        dreaminaPrompt: 'Magical barrier, glowing rose, raven faces witch, emotional tension',
    },
    {
        id: '10', title: 'Bittersweet Reunion', duration: '~6s',
        visuals: 'Dreamina: meadow, rose glows, Eli beside Mira',
        audio: 'Soft theme, final dialogue',
        transitions: 'Fade to white, sparkles',
        dialogue: [
            { character: 'Mira', line: "Eli… you came back." },
            { character: 'Eli', line: "Love always finds its way. Even through magic." },
        ],
        dreaminaPrompt: 'Meadow, Mira awakens, Eli beside her, glowing rose, magical sparkles',
    },
    {
        id: '11', title: 'Credits', duration: '~6s',
        visuals: 'Dreamina: stylized cartoon credits',
        audio: 'Original theme song',
        transitions: 'Scroll animation, magical motifs',
        dialogue: [],
        dreaminaPrompt: 'Stylized cartoon credits, magical motifs, original theme song',
    },
];

export const TIMELINE: TimelineTask[] = [
    { day: "1", task: "Pre-production Kickoff", subtasks: "- Finalize story arc & dialogue script <br> - Confirm scenes 1–11 <br> - Set up folder structure", tools: "Docs, Markdown / PDF", deliverables: "Full story arc, dialogue script, folder ready" },
    { day: "2", task: "Storyboard & AI Prompt Prep", subtasks: "- Write Dreamina prompts for each scene <br> - Assign visual style, lighting, magical effects", tools: "Markdown / PDF", deliverables: "Storyboard with AI prompts" },
    { day: "3–4", task: "Dreamina Visual Generation", subtasks: "- Input prompts scene by scene <br> - Generate PNGs / loops <br> - Organize in 03_Dreamina_Assets/", tools: "Dreamina", deliverables: "Visual assets for all 11 scenes" },
    { day: "5", task: "Voiceover Recording Prep", subtasks: "- Assign voices for Mira, Eli, Liora, Sage <br> - Prepare ElevenLabs projects", tools: "ElevenLabs", deliverables: "Voiceover project setup" },
    { day: "6–7", task: "Record Voiceovers", subtasks: "- Scene-by-scene recording <br> - Export WAV/MP3 to 04_Voiceovers/", tools: "ElevenLabs", deliverables: "Complete voiceover tracks" },
    { day: "8", task: "Music & Sound Effects", subtasks: "- Generate or source background music <br> - Add magical/ambient sound FX", tools: "AI Music / Free FX libraries", deliverables: "Music and FX tracks ready" },
    { day: "9", task: "CapCut Editing Prep", subtasks: "- Import visuals & voiceovers <br> - Sequence scenes <br> - Sync dialogue", tools: "CapCut", deliverables: "Editable timeline ready" },
    { day: "10–11", task: "Editing & Effects", subtasks: "- Apply transitions (fade, bloom, motion blur) <br> - Add particles, sparkles <br> - Add subtitles", tools: "CapCut", deliverables: "Polished scenes with effects" },
    { day: "12", task: "Review & Feedback", subtasks: "- Watch full sequence <br> - Check timing, audio balance, emotional tone", tools: "CapCut / Team Review", deliverables: "Notes for adjustments" },
    { day: "13", task: "Final Adjustments", subtasks: "- Apply corrections from review <br> - Ensure scene consistency", tools: "CapCut", deliverables: "Final timeline ready" },
    { day: "14", task: "Export & Submission", subtasks: "- Export 1080p 16:9 & 9:16 vertical <br> - Package assets, credits, AI notes <br> - Submit to hackathon", tools: "CapCut / Cloud", deliverables: "Submission package complete" },
];

export const STACK: Tool[] = [
    { layer: "Visuals", name: "Dreamina", purpose: "Cartoon-style scenes, magical effects" },
    { layer: "Voice", name: "ElevenLabs", purpose: "Character dialogues, emotion, narration" },
    { layer: "Editing", name: "CapCut", purpose: "Timeline editing, effects, subtitles, final export" },
    { layer: "Storage", name: "Local / Cloud", purpose: "Organize assets per scene; backup" },
    { layer: "Music & FX", name: "AI-generated / royalty-free", purpose: "Background score, ambiance" },
    { layer: "Documentation", name: "PDF / Markdown", purpose: "Storyboard, prompts, scripts, workflow" },
];
