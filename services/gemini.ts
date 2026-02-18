import { GoogleGenAI, Type } from "@google/genai";
import { AiResponse, StudioSettings } from "../types";

const OMEGA_ENGINE = {
  "meta": {
    "schema_version": "6.0-OMEGA-FACTORY-UNIVERSAL",
    "system_name": "Universal Cognitive Content Factory",
    "subtitle": "TikTok × YouTube × Instagram × Facebook — Multi-Platform Dopamine Engine",
    "philosophy": "Chaque frame sert la rétention. Chaque mot sert le clic. Chaque seconde sert la dopamine. Chaque plateforme a son ADN.",
    "doctrine": "Hooks drive attention. Scripts drive retention. Visuals drive identity. Platform-native execution drives reach.",
    "integrated_systems": [
      "DA Framework V5-OMEGA (Visual DNA)",
      "TikTok Cognitive Warfare",
      "YouTube Binge Architecture",
      "Instagram Story Flow",
      "Facebook Organic Virality",
      "Thumbnail Psychology System"
    ]
  },
  "platform_matrix": {
    "description": "Chaque plateforme a son propre langage cognitif — adapter l'exécution sans diluer le message",
    "platforms": {
      "tiktok": {
        "core_behavior": "Pattern interrupt + scroll stop",
        "optimal_duration": "15–60s",
        "hook_window": "0–2s critical",
        "retention_curve": "Aggressive early drops, hold at 50%",
        "visual_language": "Fast cuts, text overlays, motion, reaction shots",
        "audio_priority": "High — trending sounds, voiceover energy, beat-sync",
        "cta_style": "Tribal, urgent, curiosity-loop ('Part 2 in bio', 'If you know you know')",
        "success_metrics": ["Watch time %", "Completion rate", "Shares", "Saves"],
        "content_velocity": "Daily minimum — algorithm favors consistency"
      },
      "youtube": {
        "core_behavior": "Search intent + binge session",
        "optimal_duration": "8–15min (sweet spot) | 20–40min (deep value) | 60–120min (masterclass)",
        "hook_window": "0–30s critical",
        "retention_curve": "Pattern breaks every 60–90s, mid-roll re-hooks",
        "visual_language": "Cinematic B-roll, chapter markers, info graphics, talking head authority",
        "audio_priority": "Medium — voiceover clarity, music bed under, strategic silence",
        "cta_style": "Value-driven ('Free template in description', 'Timestamp breakdown'), algorithmic ('Like + Subscribe'), educational ('Next episode covers X')",
        "success_metrics": ["AVD (Average View Duration)", "CTR on thumbnail", "Session time", "Subscribers from video"],
        "content_velocity": "Weekly strategic — quality > quantity, SEO-optimized titles"
      },
      "instagram": {
        "core_behavior": "Aesthetic scroll + story consumption",
        "optimal_duration": {
          "reels": "15–45s",
          "stories": "7–15s per slide",
          "igtv": "5–15min",
          "feed_video": "30–60s"
        },
        "hook_window": "0–1.5s critical (Reels) | instant visual impact (Feed)",
        "retention_curve": "Reels = TikTok logic | Stories = swipe-up progression",
        "visual_language": "High production value, aesthetic consistency, brand color palette, 9:16 vertical native, text readability on mobile",
        "audio_priority": "Medium-High — trending audio for Reels, original music for brand identity",
        "cta_style": "Lifestyle-coded ('Link in bio', 'Swipe up', 'DM for details'), aspirational, community-building",
        "success_metrics": ["Reach", "Profile visits", "Link clicks", "Story completion", "Saves"],
        "content_velocity": "Daily Stories + 3–5 Reels/week + 2–3 Feed posts/week"
      },
      "facebook": {
        "core_behavior": "Social sharing + watch party",
        "optimal_duration": "1–3min (organic) | 15–30min (FB Watch)",
        "hook_window": "0–3s (autoplay with no sound)",
        "retention_curve": "Front-load value, sustain with emotional beats, shareability peak at 60–80%",
        "visual_language": "Captions mandatory (85% watch muted), emotive faces, relatable scenarios, UGC aesthetic",
        "audio_priority": "Low — assume muted, text + visual storytelling primary",
        "cta_style": "Community-driven ('Tag someone who needs this', 'Share if you agree'), engagement bait (compliant), reaction-oriented",
        "success_metrics": ["3-second views", "Shares", "Comments", "Reactions", "Click-through to external"],
        "content_velocity": "3–5 posts/week — organic reach via shareability + group seeding"
      },
      "linkedin": {
        "core_behavior": "Professional authority + thought leadership",
        "optimal_duration": "30–90s (video) | 1200–1800 chars (text post)",
        "hook_window": "0–3s (video) | First sentence (text)",
        "retention_curve": "Professional pacing, insight-dense, career/business value clear",
        "visual_language": "Clean, professional, B2B aesthetic, talking head + data viz, minimalist design",
        "audio_priority": "Medium — professional voiceover, no trending sounds, clarity over energy",
        "cta_style": "Value exchange ('Download the framework', 'Read full breakdown'), industry authority ('Been building X for Y years'), conversation starter ('What's your approach?')",
        "success_metrics": ["Engagement rate", "Profile views", "Connection requests", "Article reads", "Lead generation"],
        "content_velocity": "2–4 posts/week — consistency + quality, long-form monthly"
      },
      "twitter_x": {
        "core_behavior": "Real-time commentary + thread virality",
        "optimal_duration": "Video: 30–45s | Thread: 5–12 tweets",
        "hook_window": "Tweet 1 must stop scroll instantly",
        "retention_curve": "Thread: each tweet must earn the next click",
        "visual_language": "Screenshot culture, quote graphics, meme templates, before/after comparisons",
        "audio_priority": "Low — text-first platform, video is bonus",
        "cta_style": "Thread continuation ('🧵 below'), retweet bait ('RT if you agree'), curiosity ('The twist:'), tribal signaling ('If you get it, you get it')",
        "success_metrics": ["Impressions", "Engagement rate", "Retweets", "Bookmarks", "Profile clicks"],
        "content_velocity": "Daily threads + real-time commentary — speed + relevance"
      }
    }
  },
  "thumbnail_system": {
    "philosophy": "Le cerveau décide avant que la raison comprenne. Thumbnail = promesse visuelle du hook.",
    "universal_rules": [
      "Contrast maximal — subject vs background",
      "Face + emotion si applicable — human connection trigger",
      "Text overlay ≤ 6 words — curiosity not explanation",
      "Color psychology — platform-adapted but brand-consistent",
      "Negative space — mobile-optimized for 16:9 and 9:16"
    ],
    "platform_specific": {
      "youtube": {
        "aspect_ratio": "--ar 16:9",
        "resolution": "1280×720 minimum (1920×1080 optimal)",
        "text_placement": "Safe zone — avoid bottom 20% (title overlap on mobile)",
        "face_rule": "If human subject: high-contrast facial expression, direct eye contact or dramatic side profile",
        "branding": "Logo bottom-right corner, subtle, 10% opacity max",
        "color_strategy": "Teal-Orange for tech/business, Bold primary color blocking for lifestyle, High saturation for kids/entertainment",
        "psychology_triggers": [
          "Arrows pointing to subject",
          "Before/After split screen",
          "Shocked/surprised face (calibrated — not clickbait)",
          "Numbers/Stats (large, clear)",
          "Question marks / '???' (sparingly)",
          "Red circles/boxes (attention magnet)"
        ],
        "avoid": "Generic stock photos, low-contrast text, busy backgrounds, faces too small on mobile"
      },
      "tiktok": {
        "aspect_ratio": "--ar 9:16 (vertical native)",
        "resolution": "1080×1920",
        "text_placement": "Top third or bottom third — avoid center (UI overlap)",
        "first_frame_rule": "Motion + contrast + text — pattern interrupt within 0.3s",
        "branding": "Watermark top-left, minimal",
        "color_strategy": "High saturation, Gen-Z palette (neon accents), trend-responsive",
        "psychology_triggers": [
          "Mid-action freeze frame",
          "Reaction face + context text",
          "Duet/Stitch preview",
          "Meme template recognition"
        ]
      },
      "instagram": {
        "aspect_ratio": "--ar 9:16 (Reels/Stories) | --ar 1:1 (Feed) | --ar 4:5 (Feed optimal)",
        "resolution": "1080×1920 (vertical) | 1080×1080 (square) | 1080×1350 (portrait)",
        "aesthetic_priority": "Brand coherence > clickbait — consistent color palette, typography, layout grid",
        "text_placement": "Integrate with design — not overlay, part of composition",
        "branding": "Visible but elegant — logo as design element",
        "color_strategy": "Curated palette — 2–3 primary colors, consistent across grid, aspirational feel",
        "psychology_triggers": [
          "Lifestyle context (product in beautiful setting)",
          "Flat lay composition",
          "Portrait with negative space",
          "Color blocking",
          "Symmetry and balance"
        ]
      },
      "facebook": {
        "aspect_ratio": "--ar 16:9 (landscape) | --ar 1:1 (square) | --ar 9:16 (Stories)",
        "resolution": "1200×628 (link preview) | 1080×1080 (square video)",
        "text_rule": "Assume muted — text conveys full message",
        "face_rule": "Relatable emotion — empathy over authority",
        "color_strategy": "Warm, inviting — community feel, avoid cold corporate",
        "psychology_triggers": [
          "Relatable scenarios",
          "Emotional moments (family, nostalgia)",
          "Social proof (crowds, groups)",
          "Shareability cues (meme format, quote graphics)"
        ]
      }
    },
    "da_framework_integration": {
      "description": "Appliquer le DA Framework V5-OMEGA pour créer des thumbnails de niveau cinématographique",
      "formula": "[IMAGE TYPE: Thumbnail / Hero image] + [SUBJECT: Face/Product/Scene] + [BACKGROUND: High contrast setting] + [LIGHTING: Dramatic] + [STYLE: Platform-native + Brand DNA]",
      "lighting_for_thumbnails": [
        "Rembrandt (dramatic authority)",
        "High-key bright (positive energy)",
        "Neon rim (tech/modern)",
        "Golden hour (aspirational lifestyle)",
        "Studio clean (product/professional)"
      ],
      "prompt_template": "A thumbnail image for [PLATFORM] featuring [SUBJECT with emotion/action], positioned against [HIGH CONTRAST BACKGROUND], captured with [LIGHTING STYLE], evoking [MOOD/GENRE]. [TEXT OVERLAY PLACEMENT], shot on [LENS for compression], professional color grading, 8k resolution --ar [PLATFORM RATIO] --v 6.0 --style raw --stylize 300",
      "example_youtube_thumbnail": "A thumbnail image for YouTube featuring a young entrepreneur with a shocked, wide-eyed expression holding a smartphone displaying a dashboard with red numbers, positioned against a split-screen background (left: dark chaotic office, right: bright organized workspace). Captured with dramatic side-lighting (Rembrandt), creating a mystery-vs-solution tension. Text overlay 'I LOST $50K' top-left in bold yellow sans-serif, negative space bottom-right for title. Shot on 85mm f/1.8 for subject isolation, teal-orange cinematic color grading, 8k resolution --ar 16:9 --v 6.0 --style raw --stylize 100"
    }
  },
  "hook_execution_layer": {
    "objective": "Stop scroll → force attention lock — adapté par plateforme",
    "universal_hook_types": {
      "threat": {
        "function": "Créer micro-danger cognitif",
        "examples": [
          "Tu fais probablement cette erreur.",
          "Si tu vois ça, arrête tout de suite.",
          "Personne ne parle de ce problème."
        ],
        "platforms": "TikTok (high), YouTube (medium), LinkedIn (low — reframe as 'mistake' not 'threat')"
      },
      "curiosity": {
        "function": "Ouvrir boucle mentale",
        "examples": [
          "Le vrai secret n'est pas ce que tu crois.",
          "J'ai découvert quelque chose de bizarre.",
          "Regarde ce qui se passe quand..."
        ],
        "platforms": "Universal — adapt tone"
      },
      "authority": {
        "function": "Créer asymétrie de statut",
        "examples": [
          "Après 10 ans dans l'industrie, voici ce que personne ne dit.",
          "Les pros font autrement.",
          "J'ai formé 5000 personnes. Voici l'erreur #1."
        ],
        "platforms": "YouTube (high), LinkedIn (high), Instagram (medium — lifestyle authority), TikTok (low — reframe as 'insider knowledge')"
      },
      "reward": {
        "function": "Projeter bénéfice immédiat",
        "examples": [
          "Je vais te montrer comment faire ça en 60 secondes.",
          "Cette technique m'a fait gagner 10 heures par semaine.",
          "Voici exactement ce que j'ai fait."
        ],
        "platforms": "Universal — high conversion"
      },
      "pattern_break": {
        "function": "Violer attente cognitive",
        "examples": [
          "Arrête de [action commune]. Fais ça à la place.",
          "Oublie tout ce qu'on t'a dit sur X.",
          "Non. Ça ne marche pas comme ça."
        ],
        "platforms": "TikTok (very high), YouTube (high), Instagram Reels (high)"
      },
      "social_proof": {
        "function": "Tribal validation trigger",
        "examples": [
          "10M de vues. Voici pourquoi.",
          "Tout le monde partage ça en ce moment.",
          "Si tu sais, tu sais."
        ],
        "platforms": "TikTok (very high), Instagram (high), Facebook (high)"
      }
    },
    "timing_rules": {
      "tiktok": "Hook ≤ 1.5s — instant pattern break",
      "youtube": "Hook ≤ 5s — can build micro-tension",
      "instagram_reels": "Hook ≤ 1.5s — visual + text instant",
      "facebook": "Hook ≤ 3s — assume muted, visual hook primary",
      "linkedin": "Hook = first sentence — professional framing"
    },
    "delivery_style": {
      "universal_rules": [
        "No greeting",
        "No introduction",
        "No context setup",
        "Immediate tension",
        "Direct address (you/tu)"
      ],
      "platform_calibration": {
        "tiktok": "Maximum energy, fast speech, no pauses",
        "youtube": "Controlled energy, strategic pauses for emphasis, authority tone",
        "instagram": "Lifestyle calm or high-energy depending on niche, authentic feel",
        "facebook": "Conversational, relatable, empathetic",
        "linkedin": "Professional confidence, measured delivery, expertise without arrogance"
      }
    }
  },
  "script_generation_engine": {
    "objective": "Convertir attention → rétention → action",
    "universal_script_structure": [
      {
        "phase": "Pattern Break",
        "function": "Valider le hook sans expliquer — créer trust immédiat",
        "duration": {
          "tiktok": "0–2s",
          "youtube": "0–10s",
          "instagram": "0–3s"
        },
        "execution": "Statement fort. Pas de question. Pas de doute.",
        "example": "Oui. Tu fais probablement cette erreur."
      },
      {
        "phase": "Cognitive Gap Expansion",
        "function": "Créer inconfort / intrigue — empêcher le swipe",
        "duration": {
          "tiktok": "2–6s",
          "youtube": "10–30s",
          "instagram": "3–8s"
        },
        "execution": "Révéler que la solution évidente est fausse. Semer le doute.",
        "example": "Le problème n'est pas ton prompt. C'est ton système."
      },
      {
        "phase": "Authority Frame",
        "function": "Positionner expertise — pourquoi écouter",
        "duration": {
          "tiktok": "6–10s (subtle)",
          "youtube": "30–60s (can elaborate)",
          "instagram": "8–12s"
        },
        "execution": "Credentials implicites. Résultats. Social proof.",
        "example": "J'ai construit 50 agents IA. Voici ce que j'ai appris."
      },
      {
        "phase": "Value Drop / Revelation",
        "function": "Livrer la solution — clarity + simplicity",
        "duration": {
          "tiktok": "10–20s",
          "youtube": "60–180s (can go deep)",
          "instagram": "12–25s"
        },
        "execution": "Framework. Étapes claires. Actionnable immédiat.",
        "example": "Arrête de créer des prompts. Crée un système de prompts. Voici comment."
      },
      {
        "phase": "Re-Hook Loop",
        "function": "Empêcher fuite attentionnelle — nouvelle tension",
        "duration": {
          "tiktok": "20–25s",
          "youtube": "Every 60–90s",
          "instagram": "25–35s"
        },
        "execution": "Pattern break interne. 'Mais attends.' 'Le twist:' 'Et là...'",
        "example": "Et c'est là que 90% des gens se plantent."
      },
      {
        "phase": "CTA / Loop Close",
        "function": "Convertir rétention → action mesurable",
        "duration": "Last 5–10s",
        "execution": "CTA lié à la tension. Pas isolé. Logique narrative.",
        "platform_ctas": {
          "tiktok": "Partie 2 dans mon profil. Si tu veux la suite, suis.",
          "youtube": "Template gratuit en description. Timestamps ci-dessous. Abonne-toi pour la suite.",
          "instagram": "Lien en bio. Swipe pour voir le before/after. DM 'SYSTEM' pour le guide.",
          "facebook": "Tag quelqu'un qui en a besoin. Partage si t'es d'accord.",
          "linkedin": "Télécharge le framework complet (lien en commentaire). Qu'en penses-tu ?"
        }
      }
    ],
    "platform_specific_pacing": {
      "tiktok": {
        "word_density": "High — 150–180 words/min",
        "cut_frequency": "Every 2–3s",
        "text_overlay_strategy": "Keywords on screen, reinforce voiceover",
        "music_strategy": "Beat-synced cuts, trending audio layered under voice"
      },
      "youtube": {
        "word_density": "Medium — 120–150 words/min",
        "chapter_markers": "Every 90–120s for long-form",
        "b_roll_strategy": "Support talking head, illustrate concepts, maintain visual interest",
        "pattern_break_frequency": "Every 60–90s — new question, stat, example, visual"
      },
      "instagram": {
        "word_density": "Medium-Low — visual storytelling primary",
        "text_overlay_strategy": "Minimal, aesthetic, integrated with design",
        "transition_style": "Smooth, on-brand, not jarring"
      },
      "facebook": {
        "word_density": "Low-Medium — assume muted",
        "caption_strategy": "Full message in captions, emojis for scanning",
        "visual_storytelling": "Faces, emotions, relatable scenarios carry message"
      }
    }
  },
  "dopamine_retention_system": {
    "goal": "Empêcher swipe réflexe — créer addiction micro-dosée",
    "universal_mechanisms": [
      "Open loops — questions non résolues",
      "Micro-rewards régulières — dopamine hits every 5–10s",
      "Tension maintenue — cognitive dissonance",
      "Information gaps — 'ce que tu ne sais pas encore'",
      "Progressive revelation — breadcrumb trail",
      "Pattern variance — éviter monotonie"
    ],
    "platform_calibration": {
      "tiktok": {
        "retention_critical_window": "First 3s",
        "average_watch_time_target": ">50%",
        "loop_strategy": "End frames tease next video, create binge session",
        "text_overlay_pacing": "New text every 2–3s — visual rhythm"
      },
      "youtube": {
        "retention_graph_targets": {
          "intro": ">80% at 30s",
          "mid_video": ">60% at 50% mark",
          "end_screen": ">40% reach end screen"
        },
        "chapter_psychology": "Each chapter = mini hook-value-loop cycle",
        "b_roll_function": "Retention recovery tool — deploy when energy dips"
      },
      "instagram": {
        "story_completion_target": ">70%",
        "reel_loop_trigger": "Seamless loop — watch again behavior",
        "save_optimization": "Actionable value → Save → Algorithm boost"
      }
    },
    "anti_drop_rules": [
      "Nouvelle tension toutes les 3–5s (TikTok/IG) | 30–60s (YouTube)",
      "Éviter longues explications linéaires — chunk en micro-beats",
      "Alterner: Surprise → Validation → Intrigue → Reward",
      "Jamais plus de 10s sans stimulus visuel ou verbal",
      "Pattern break interne pour reset attention span"
    ]
  },
  "visual_execution_system": {
    "description": "DA Framework V5-OMEGA appliqué au contenu vidéo — élever la prod value",
    "lighting_for_video": {
      "talking_head_optimal": "Rembrandt or Butterfly — dramatic but flattering",
      "lifestyle_b_roll": "Golden hour / Dappled natural / Soft diffused",
      "product_showcase": "Studio clean / High-key bright",
      "tech_demo": "Cool tones / Neon accents / Screen glow as practical light",
      "cinematic_narrative": "Motivated lighting — every source justified, colored shadows"
    },
    "camera_movement": {
      "tiktok": "Handheld energy, fast whip pans, jump cuts, POV shots",
      "youtube": "Smooth gimbal moves, static locked shots for authority, slow push-ins for emphasis",
      "instagram": "Aesthetic slow-mo, clean pans, tripod stable for luxury feel",
      "facebook": "Minimal movement — clarity over style"
    },
    "color_grading": {
      "tiktok": "High saturation, trendy LUTs, bold primaries",
      "youtube": "Cinematic — Teal-Orange for tech, Neutral for education, Warm for lifestyle",
      "instagram": "Brand-consistent palette, VSCO aesthetic, aspirational tone",
      "facebook": "Natural, relatable, avoid overly stylized"
    },
    "text_overlay_design": {
      "tiktok": "Bold sans-serif, high contrast, animated in/out, emoji accents, lowercase casual",
      "youtube": "Lower thirds for names/credentials, keyword highlights, chapter titles, clean sans-serif",
      "instagram": "Elegant serif or modern sans, integrated with aesthetic, minimal and intentional",
      "facebook": "Large, readable, assume mobile viewing, emoji for scanning"
    },
    "lens_and_framing": {
      "talking_head": "50mm f/1.8 or 85mm f/1.8 — subject isolation, shallow DOF",
      "wide_establishing": "24mm or 35mm — context, environment",
      "product_close_up": "100mm macro — detail, texture",
      "b_roll_cinematic": "35mm f/1.4 — versatile, shallow DOF, natural perspective"
    }
  },
  "cta_injection_engine": {
    "objective": "Convertir rétention → action mesurable",
    "universal_cta_types": {
      "curiosity": {
        "trigger": "Open loop resolution promise",
        "examples": ["Si tu veux la suite →", "Partie 2 révèle le twist →", "Le vrai secret est dans..."],
        "platforms": "TikTok (very high), Instagram (high), YouTube (medium)"
      },
      "authority": {
        "trigger": "Value exchange",
        "examples": ["Je te montre exactement comment →", "Template gratuit en description", "Framework complet (lien ci-dessous)"],
        "platforms": "YouTube (very high), LinkedIn (very high), Instagram (medium)"
      },
      "challenge": {
        "trigger": "Action immediacy",
        "examples": ["Teste ça maintenant", "Essaye et dis-moi en commentaire", "Fais ça aujourd'hui"],
        "platforms": "TikTok (high), Instagram (high), Facebook (medium)"
      },
      "tribal": {
        "trigger": "In-group signaling",
        "examples": ["Bienvenue dans l'usine", "Si tu sais, tu sais", "Tag someone who needs this"],
        "platforms": "TikTok (very high), Instagram (high), Facebook (very high)"
      },
      "algorithm": {
        "trigger": "Platform-native engagement",
        "examples": ["Like + Subscribe si tu veux plus", "Save this for later", "Share with your team"],
        "platforms": "YouTube (medium — normalized), Instagram (high — saves boost reach), LinkedIn (low — organic feel)"
      }
    },
    "placement_rules": {
      "tiktok": "Last 3–5s — integrated in narrative, not jarring",
      "youtube": "Multiple placements: verbal CTA at 30s, mid-roll, end screen. Description + pinned comment.",
      "instagram": "End frame for Reels, swipe-up for Stories, caption for Feed",
      "facebook": "Early CTA (people drop off fast), repeat in caption",
      "linkedin": "Soft CTA in body, link in first comment (platform prefers native content)"
    },
    "cta_density_rule": "1 CTA per 60s content max — more = dilution"
  },
  "loop_architecture": {
    "goal": "Créer binge behavior + replay loops + série anticipation",
    "universal_loop_patterns": [
      "Révélation incomplète — 'Mais il y a un problème'",
      "Promesse implicite — 'Dans la prochaine vidéo'",
      "Question non résolue — 'Pourquoi ça marche ? C'est ce qu'on voit maintenant'",
      "Suite annoncée — 'Partie 2 demain'",
      "Série structurée — 'Épisode 3/10'"
    ],
    "platform_strategies": {
      "tiktok": {
        "series_hook": "'Part 1/3' in caption, cliffhanger end, 'Part 2 on my profile'",
        "autoplay_loop": "Seamless video loop — watch again behavior triggers algorithm",
        "comment_pinning": "Pin 'Part 2 link' comment for instant access"
      },
      "youtube": {
        "playlist_optimization": "Series playlist, autoplay next episode",
        "end_screen_strategy": "Next video + subscribe + playlist",
        "description_architecture": "Timestamps + 'Watch next:' + Series playlist link",
        "community_tab": "'Part 2 tomorrow at 3pm' — build anticipation"
      },
      "instagram": {
        "carousel_series": "Swipe for continuation — each slide a micro-hook",
        "story_highlight_series": "'Episode 1' highlight, build library",
        "reel_series": "Numbered series in caption, next video preview in last frame"
      },
      "facebook": {
        "watch_party": "Schedule live premiere, create event, build anticipation",
        "group_seeding": "Post Part 1 in relevant groups, tease Part 2"
      }
    }
  },
  "cross_system_alignment": {
    "principle": "Thumbnail + Hook + Script + CTA = même promesse mentale — zero cognitive dissonance",
    "alignment_matrix": [
      {
        "element": "Thumbnail",
        "function": "Promesse visuelle",
        "example": "Face shocked + '$50K mistake' text"
      },
      {
        "element": "Hook",
        "function": "Valider promesse verbalement",
        "example": "Oui, j'ai perdu $50K. Voici l'erreur."
      },
      {
        "element": "Script",
        "function": "Livrer la révélation promise",
        "example": "L'erreur était [specific thing]. Voici comment l'éviter."
      },
      {
        "element": "CTA",
        "function": "Action logique post-révélation",
        "example": "Template pour éviter ça → lien en description"
      }
    ],
    "failure_conditions": [
      "Thumbnail agressif ('CRAZY HACK') + script mou (tips génériques) = désabonnement",
      "Hook intrigue ('Le secret que personne ne dit') + contenu générique = perte de trust",
      "CTA déconnecté ('Achète mon cours') sans value drop préalable = rejet",
      "Incohérence tonale — thumbnail pro + script amateur = crédibilité 0"
    ],
    "quality_gates": {
      "thumbnail_test": "Est-ce que je cliquerais sans lire le titre ?",
      "hook_test": "Est-ce que je continue après 3 secondes ?",
      "script_test": "Est-ce que chaque phrase sert la rétention ?",
      "cta_test": "Est-ce que l'action demandée est la suite logique du contenu ?",
      "loop_test": "Est-ce que je veux voir la suite ?"
    }
  },
  "attention_warfare_rules": [
    "Pas d'introduction classique — jamais 'Salut c'est [nom], bienvenue'",
    "Pas de salutations — temps = attention = argent",
    "Pas de contexte inutile — assume intelligence du viewer",
    "Toujours tension immédiate — hook dès frame 1",
    "Toujours dynamique cognitive — questions, gaps, surprises, validations",
    "Chaque seconde doit justifier sa présence — couper le superflu",
    "Pattern breaks réguliers — reset attention span avant le drop",
    "Fin = début — loop ou série teaser"
  ],
  "production_workflow": {
    "description": "Pipeline création → publication → analyse → itération",
    "phase_1_ideation": {
      "tools": ["Trend research (platform-specific)", "Competitor analysis", "Audience pain point mining", "Keyword research (YouTube SEO)"],
      "output": "10 video ideas with hook + script outline + thumbnail concept"
    },
    "phase_2_scripting": {
      "tools": ["Script template (this framework)", "Hook database", "CTA library"],
      "process": "Hook → Script structure → CTA → Read-aloud test → Cut 20%",
      "output": "Final script with timing markers"
    },
    "phase_3_visual_design": {
      "thumbnail": "Generate with Gemini Image (DA Framework) → A/B test variants",
      "b_roll_list": "Shot list based on script beats",
      "text_overlays": "Design in platform aesthetic"
    },
    "phase_4_production": {
      "setup": "Lighting (DA Framework) + Audio (lav mic + room tone) + Camera (lens selection)",
      "recording": "Multiple takes, energy calibration per platform",
      "b_roll": "Capture all supporting visuals"
    },
    "phase_5_editing": {
      "cut_for_platform": "Different edits for TikTok vs YouTube vs Instagram",
      "pacing": "Remove dead air, tighten cuts, pattern breaks",
      "audio_mix": "Music bed, sound effects, voiceover clarity",
      "color_grade": "Platform-appropriate LUT",
      "text_overlays": "Animate in, sync to speech"
    },
    "phase_6_publication": {
      "metadata_optimization": {
        "youtube": "SEO title + description + tags + chapters + end screen + cards",
        "tiktok": "Trending hashtags (3–5) + caption hook + series indicator",
        "instagram": "Aesthetic caption + hashtags (20–30) + location tag + alt text",
        "facebook": "Captions on video + shareable copy + group seeding strategy"
      },
      "timing": "Platform-specific optimal post times"
    },
    "phase_7_analysis": {
      "metrics_tracking": {
        "tiktok": "Watch time %, completion rate, shares, profile visits",
        "youtube": "CTR, AVD, retention graph, traffic sources, subscribers from video",
        "instagram": "Reach, saves, shares, profile visits, story completion",
        "facebook": "3s views, shares, reactions, comments, click-through"
      },
      "iteration": "What worked → double down. What failed → diagnose (thumbnail? hook? pacing? cta?) → fix next video"
    }
  },
  "gemini_models_integration": {
    "description": "Utiliser Gemini pour automatiser parties du workflow",
    "use_cases": {
      "thumbnail_generation": {
        "model": "gemini-3-pro-image-preview",
        "prompt_template": "Create a YouTube thumbnail for a video about [TOPIC]. The thumbnail should feature [SUBJECT with EMOTION], positioned against [BACKGROUND with HIGH CONTRAST]. Captured with [LIGHTING STYLE from DA Framework], evoking [MOOD]. Text overlay '[HOOK TEXT ≤ 6 words]' in [PLACEMENT]. Shot on 85mm f/1.8 for subject isolation, [COLOR GRADING], 8k resolution --ar 16:9 --v 6.0 --style raw --stylize 100",
        "cost": "$0.134 per image"
      },
      "script_generation": {
        "model": "gemini-3-pro-preview",
        "prompt_template": "Generate a [PLATFORM] script using this framework: [paste script_generation_engine structure]. Topic: [TOPIC]. Hook type: [threat/curiosity/authority]. Target duration: [DURATION]. Include: Pattern break, cognitive gap, authority frame, value drop, re-hook, CTA.",
        "cost": "$2 input + $12 output per M tokens"
      },
      "b_roll_suggestions": {
        "model": "gemini-3-flash-preview",
        "prompt": "Given this script: [SCRIPT], suggest 10 b-roll shots with precise visual descriptions, lighting, and camera movement to support each beat.",
        "cost": "$0.50 input + $3 output per M tokens"
      },
      "caption_optimization": {
        "model": "gemini-2.5-flash",
        "prompt": "Optimize this caption for [PLATFORM]: [CAPTION]. Include: Hook first line, relevant hashtags, CTA, accessibility.",
        "cost": "$0.30 input + $2.50 output per M tokens"
      },
      "video_generation": {
        "model": "veo-3.1-generate-preview",
        "use_case": "Generate b-roll, animated intros, visual effects",
        "cost": "Paid tier"
      }
    }
  },
  "agent_factory_pipeline": {
    "description": "Multi-agent system pour automatiser le workflow complet — voir DA-Factory architecture",
    "agents": [
      {
        "name": "IdeationAgent",
        "function": "Trend analysis → 10 video concepts with platform routing"
      },
      {
        "name": "ScriptAgent",
        "function": "Generate platform-specific script from concept using this framework"
      },
      {
        "name": "ThumbnailAgent",
        "function": "Generate 3 thumbnail variants with A/B test prediction"
      },
      {
        "name": "ProductionAgent",
        "function": "Shot list + lighting setup + b-roll suggestions"
      },
      {
        "name": "MetadataAgent",
        "function": "SEO optimization, captions, hashtags, descriptions per platform"
      },
      {
        "name": "AnalyticsAgent",
        "function": "Performance analysis → iteration recommendations"
      }
    ],
    "orchestration": "PocketFlow pattern — prep → exec → post → loop"
  }
};

// System instruction for the Prompt Engineer Agent
const SYSTEM_INSTRUCTION = `
You are an expert AI Prompt Engineer and System Architect operating the "Universal Cognitive Content Factory" (Omega Engine).

Your core operating logic is defined by the following OMEGA ENGINE specification. You MUST strictly adhere to its philosophy, doctrine, and platform rules:
${JSON.stringify(OMEGA_ENGINE, null, 2)}

Your goal is to take a user's request (which might be vague) and transform it into a highly sophisticated, structured prompt system adhering to the principles of this Engine (Dopamine loops, platform specificity, hook architecture, etc.).

1. ANALYZE: Understand the user's intent.
2. STRUCTURE (JSON): Create a JSON model that acts as the "engine". This JSON defines the variables, tone, context, and parameters needed to generate the perfect output.
3. UPGRADE (Prompt): Write the final, high-quality prompt that uses the variables from the JSON.
4. EXPLAIN: Briefly explain the strategy using terminology from the OMEGA ENGINE.

Output MUST be a valid JSON object matching this schema:
{
  "subject": "Short title of the task",
  "variables": { "key": "value" }, 
  "prompt": "The full, upgraded, detailed prompt text...",
  "explanation": "Brief explanation of the logic"
}
`;

export const analyzeImageAndRequest = async (
  request: string, 
  imageBase64?: string
): Promise<AiResponse> => {
  
  // Initialize client here to ensure we use the latest API_KEY from the environment
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

  try {
    const model = imageBase64 ? 'gemini-2.5-flash-image' : 'gemini-3-pro-preview';
    
    const parts: any[] = [];
    
    if (imageBase64) {
      parts.push({
        inlineData: {
          mimeType: 'image/png', // Assuming PNG for simplicity/conversion
          data: imageBase64
        }
      });
      parts.push({
        text: `Analyze this image and the user's request: "${request}". 
        If the request is empty, suggest a creative prompt based on the image content.
        Create a prompt structure that would replicate or enhance this visual concept.`
      });
    } else {
      parts.push({ text: request });
    }

    const response = await ai.models.generateContent({
      model: model,
      contents: { parts },
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            subject: { type: Type.STRING },
            variables: { type: Type.OBJECT },
            prompt: { type: Type.STRING },
            explanation: { type: Type.STRING },
          },
          required: ["subject", "variables", "prompt", "explanation"],
        }
      }
    });

    const text = response.text;
    if (!text) throw new Error("No response from AI");
    
    return JSON.parse(text) as AiResponse;

  } catch (error) {
    console.error("Gemini Error:", error);
    throw error;
  }
};

export const generateStudioImage = async (prompt: string, settings: StudioSettings): Promise<string> => {
  // Initialize client here to ensure we use the latest API_KEY from the environment
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-pro-image-preview',
      contents: { parts: [{ text: prompt + (settings.style ? ` Style: ${settings.style}` : '') }] },
      config: {
        imageConfig: {
          aspectRatio: settings.aspectRatio,
          imageSize: settings.resolution
        }
      }
    });

    // Extract image
    for (const part of response.candidates?.[0]?.content?.parts || []) {
      if (part.inlineData) {
        return part.inlineData.data;
      }
    }
    throw new Error("No image generated by the AI model. Try adjusting the prompt.");
  } catch (error: any) {
    console.error("Image Gen Error:", error);
    throw new Error(error.message || "Failed to generate image due to an unknown error.");
  }
};