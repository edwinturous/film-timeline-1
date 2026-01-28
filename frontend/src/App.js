import React from "react";
import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import ResearchHero from "./components/ResearchHero";
import MethodologySection from "./components/MethodologySection";
import NarrativeSlide from "./components/NarrativeSlide";
import TimelineView from "./components/TimelineView";
import Footer from "./components/Footer";
import { moviesData } from "./data/mockMovies";

const Home = () => {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <ResearchHero />

      {/* Methodology Section */}
      <MethodologySection />

      {/* Slide 1: Romance Didn't Decline. The Conditions Did. */}
      <NarrativeSlide
        id="slide-1"
        slideNumber="1"
        title="Romance Didn't Decline. The Conditions That Sustained It Did."
        observation={[
          "Between 1995–2010, romance made up ~35–40% of top box office performers.",
          "Between 2015–2025, that share dropped to <10%.",
          "For three decades, Hindi cinema was powered by romantic optimism — not because filmmakers were sentimental, but because society was.",
          "Romance thrived when people believed: the future would be better than the past, love could change your life, individual choice mattered, emotions were worth risking for.",
          "That belief system cracked."
        ]}
        yearRange={{ start: 2015, end: 2025 }}
        chartTitle="Genre Distribution (2015–2025)"
        highlightGenre="Romantic"
        moviesData={moviesData}
        insight="Romantic cinema isn't about love stories. It's about belief systems. And that belief system cracked."
      />

      {/* New Slide 1.5: Box Office Data Shows Clear Genre Rotation */}
      <NarrativeSlide
        id="slide-1-5"
        slideNumber="1.5"
        title="Box Office Data Shows a Clear Genre Rotation"
        observation={[
          "Peak Romance Era (mid-90s to late-2000s): Romantic and relationship-led films dominated box office longevity, repeat viewing, and music monetisation.",
          "Examples: DDLJ (1995) – theatrical run measured in years. Kuch Kuch Hota Hai (1998). Hum Dil De Chuke Sanam (1999). Kal Ho Naa Ho (2003). Veer-Zaara (2004). Jab We Met (2007).",
          "Pattern: Moderate opening → Strong word-of-mouth → Long tail revenues → Multi-generational appeal.",
          "Post-2013 Shift: Pure romance films increasingly fail to open. Even critically acclaimed love stories struggle theatrically.",
          "Examples: Tamasha (2015) – underperformed theatrically, revived on OTT. Laila Majnu (2018) – negligible theatrical footprint. Notebook (2019). Gehraiyaan (2022) – straight-to-streaming.",
          "Meanwhile, identity, power, and conflict-led films dominate: Baahubali (2015–17). Uri (2019). The Kashmir Files (2022). KGF (2018–22). Animal (2023)."
        ]}
        yearRange={{ start: 1995, end: 2025 }}
        chartTitle="Complete Genre Evolution (1995–2025)"
        highlightGenre="Romantic"
        moviesData={moviesData}
        insight="Romance monetised time, not just opening weekend. Theatrical success shifted from emotion-led to assertion-led cinema."
      />

      {/* Slide 2: From Personal to Tribal */}
      <NarrativeSlide
        id="slide-2"
        slideNumber="2"
        title="From 'You & Me' to 'Us vs Them'"
        observation={[
          "As societies move from personal aspiration to group anxiety, stories shift from connection to conflict.",
          "Romance is built on: ambiguity, doubt, longing, emotional risk. Romance asks: 'Will they choose each other?'",
          "Political/action/masculine cinema is built on: clarity, moral certainty, enemies, emotional dominance. It asks: 'Who are we fighting?'"
        ]}
        showComparison={true}
        comparisonData={[
          { label: "Peak Romance Era\n1995–2005", start: 1995, end: 2005 },
          { label: "Transition Period\n2006–2012", start: 2006, end: 2012 },
          { label: "Action/Political Era\n2016–2025", start: 2016, end: 2025 }
        ]}
        highlightGenre="Romantic"
        moviesData={moviesData}
        dataPoints={[
          { value: "~45%", label: "Romance/Family Drama\n(Peak Era: 1995-2005)" },
          { value: "~30%", label: "Romance\n(Transition: 2006-2012)" },
          { value: "6-8%", label: "Romance\n(Current Era: 2016-2025)" },
          { value: "55-60%", label: "Action/Political Cinema\n(Current Era: 2016-2025)" }
        ]}
        insight="Identity filled the void romance left behind. Love stories say: 'Your inner life matters.' Identity-driven stories say: 'Your group matters. Pick a side.'"
      />

      {/* Slide 3: Romance Is a Luxury Emotion */}
      <NarrativeSlide
        id="slide-3"
        slideNumber="3"
        title="Romance Is a Luxury Emotion"
        observation={[
          "Romance works when: survival is not the primary anxiety, dignity feels attainable, tomorrow feels personal.",
          "When life feels expandable, people invest in inner lives. But when life feels compressed: identity hardens, softness retreats, emotions become liabilities.",
          "The revenue shape changed because the emotional shape changed."
        ]}
        dataPoints={[
          { value: "25-30%", label: "Romance Opening Weekend\n(Peak Era: 1995-2005)" },
          { value: "70%", label: "Romance Long Tail Revenue\n(Peak Era: 1995-2005)" },
          { value: "45-60%", label: "Action Opening Weekend\n(Current Era: 2015-2025)" },
          { value: "Minimal", label: "Action Long Tail Revenue\n(Current Era: 2015-2025)" }
        ]}
        insight="Theatrical economics now reward intensity, not endurance. Romance monetises time. The market now prices urgency. Romance requires vulnerability. Anxious societies don't reward vulnerability — they reward certainty."
      />

      {/* Slide 4: When Society Stops Feeling Safe to Feel */}
      <NarrativeSlide
        id="slide-4"
        slideNumber="4"
        title="When Society Stops Feeling Safe to Feel"
        observation={[
          "The core theatrical audience changed — not just demographically, but psychologically.",
          "2000–2010: Age 18–30. Income growth 8–10% CAGR. Stable employment. High emotional tolerance. People believed: their work mattered, progress was real, autonomy was possible, the future was theirs.",
          "2015–2025: Age 18–30. Income growth 3–4% CAGR. Job churn + gig economy. Constant social comparison. Low ambiguity tolerance.",
          "When people stop feeling proud of their work, progress, autonomy, and future — they seek pride in: identity, history, grievance, belonging."
        ]}
        dataPoints={[
          { value: "18-30", label: "Age Range\n(Both Eras)" },
          { value: "8-10%", label: "Income Growth CAGR\n(2000-2010)" },
          { value: "3-4%", label: "Income Growth CAGR\n(2015-2025)" },
          { value: "Stable", label: "Employment Outlook\n(2000-2010)" },
          { value: "Precarious", label: "Employment Outlook\n(2015-2025)" }
        ]}
        insight="Romance thrives in upward mobility cycles. Polarisation thrives in anxiety cycles. India's box office didn't become angrier. India became more uncertain. Cinema followed."
      />

      {/* Slide 5: Why Masculinity Changed the Screen */}
      <NarrativeSlide
        id="slide-5"
        slideNumber="5"
        title="Why Masculinity Changed the Screen"
        observation={[
          "Romance needs emotional fluency. But modern male identity is under pressure: economic insecurity, social comparison, loss of traditional roles, cultural ridicule of softness.",
          "So cinema compensates. We see: aggression framed as righteousness, dominance replacing desire, possession replacing partnership.",
          "~65–70% of opening-weekend theatrical footfall: Young men (18–34), single-ticket purchases.",
          "Romance viewership over-indexes on OTT by ~1.6x: Women, couples, 30+ demographics."
        ]}
        dataPoints={[
          { value: "65-70%", label: "Young men (18-34) drive opening weekends" },
          { value: "1.6x", label: "Romance over-indexing on OTT" },
          { value: "Single", label: "Dominant ticket purchase pattern" }
        ]}
        insight="Love becomes conquest. Emotion becomes weakness. Romance doesn't disappear — it mutates into control. Romance didn't lose viewers. It lost the venue that decides box office narratives."
      />

      {/* Slide 6: Romance Needs Memory. Music Lost Its Shelf Life. */}
      <NarrativeSlide
        id="slide-6"
        slideNumber="6"
        title="Romance Needs Memory. Music Lost Its Shelf Life."
        observation={[
          "Romance is a slow emotion. It needs time, context, buildup. It relied on afterlife: songs at weddings, radio replays, cultural memory.",
          "Pre-2012: Film albums contributed 20–30% of lifetime recall. Radio + weddings + TV sustained memory for years. Songs became generational markers.",
          "Post-2016: Music entered a manufacturing phase. Songs are now made to trend on reels. No single album commands >5–7% share of annual listens.",
          "Playlist culture fragments recall. Songs detach from films. Longevity and shelf life of tracks have reduced exponentially.",
          "Action/political films don't rely on afterlife. They monetise momentum + discourse."
        ]}
        dataPoints={[
          { value: "20-30%", label: "Album Contribution to Film Recall\n(Pre-2012)" },
          { value: "5-7%", label: "Album Share of Annual Listens\n(Post-2016)" },
          { value: "Years", label: "Song Shelf Life\n(Pre-2012)" },
          { value: "Weeks", label: "Song Shelf Life\n(Post-2016)" }
        ]}
        insight="Romance needed memory. The ecosystem stopped rewarding memory. Love requires reflection. The market rewards reaction. Music became a reel-trend tool, not a cultural memory keeper."
      />

      {/* Slide 7: Social Media Algorithms Finished the Job */}
      <NarrativeSlide
        id="slide-7"
        slideNumber="7"
        title="Social Media Algorithms Finished the Job"
        observation={[
          "Romance is a slow emotion. It needs time, context, buildup. But platforms reward: instant emotional comprehension, clippable moments, symbolic wins, collective validation.",
          "Romance scenes: context-heavy, slow payoff, emotionally private. They don't travel as clips.",
          "Action/political scenes: compressible into 30–60 seconds, chantable dialogue, high-arousal emotion. They weaponise distribution.",
          "Romance is also harder to write now. Earlier conflicts were cinematic: family vs lovers, tradition vs choice. Today's conflicts: class anxiety, emotional unavailability, therapy language, power imbalance, commitment fear, digital intimacy. They're real — but less mythic."
        ]}
        dataPoints={[
          { value: "30-60 sec", label: "Optimal Clip Length\nfor Virality" },
          { value: "High Arousal", label: "Emotion Type Algorithms Reward" },
          { value: "Context-Heavy", label: "Romance Scene Requirement" },
          { value: "Instant", label: "Platform Reward Timeframe" }
        ]}
        insight="This is not ideology-driven cinema. It's distribution-adaptive storytelling. Cinema adapts to distribution, not taste. Writers escape into spectacle, ideology, revenge, simplified morality — not because they want to polarise, but because it's easier to dramatise."
      />

      {/* New Slide 7.5: Audience Cohort Economics */}
      <NarrativeSlide
        id="slide-7-5"
        slideNumber="7.5"
        title="Audience Cohort Economics Explain the Shift"
        observation={[
          "1995–2010: The Romance-Friendly Cohort",
          "Core audience: Urbanising middle class. First-generation aspirers. Rising disposable income. Stable employment expectations. Lower social comparison pressure.",
          "Emotional state: 'Life is improving. I can afford to feel.' Romance fits this cohort because: love = choice, emotions = agency, future = expandable.",
          "2013–2025: The Anxiety Cohort",
          "Core audience today: Younger median age. Slower income growth. Higher competition. Precarious jobs. Algorithmic comparison culture. Constant political & cultural churn.",
          "Emotional state: 'Life is uncertain. I need certainty.' This cohort prefers cinema that offers: moral clarity, dominance, validation, external enemies, symbolic wins."
        ]}
        dataPoints={[
          { value: "Rising", label: "Disposable Income\n(1995-2010)" },
          { value: "Slower", label: "Income Growth\n(2013-2025)" },
          { value: "Choice", label: "Romance = Choice\n(1995-2010)" },
          { value: "Certainty", label: "Action = Certainty\n(2013-2025)" }
        ]}
        insight="Romance feels indulgent. Assertion feels necessary. Cinema didn't choose sides. It followed wallets and worldviews."
      />

      {/* Slide 8: The Big Interlink */}
      <NarrativeSlide
        id="slide-8"
        slideNumber="8"
        title="The Big Interlink"
        observation={[
          "Romance declines when people stop believing the future is personal.",
          "Political/action cinema rises when people start believing the future is tribal.",
          "One is about becoming. The other is about defending.",
          "Cinema follows fear faster than hope.",
          "Romance thrives when the future feels personal. Political/action cinema thrives when audiences seek certainty.",
          "India didn't stop loving love. It stopped feeling safe enough to sit with ambiguity — in public."
        ]}
        insight="Romance didn't fail cinema. Cinema adapted to a society that no longer feels safe enough to feel. The box office re-priced emotion."
      />

      {/* Complete Timeline - From 2025 back to 1970 */}
      <TimelineView moviesData={moviesData} />

      {/* Footer */}
      <Footer />
    </div>
  );
};

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
