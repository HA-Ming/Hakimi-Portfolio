import { useState } from "react";
import {
  Activity,
  ArrowDown,
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  BriefcaseBusiness,
  Cat,
  Check,
  Code2,
  Fingerprint,
  GitMerge,
  MousePointerClick,
  Send,
  Server,
  ShoppingCart,
  ShieldCheck,
  Sparkles,
  Wrench,
  X,
} from "lucide-react";
import { Badge } from "./components/reui/badge.jsx";

const experience = [
  {
    role: "Technical Advertiser Solution Analyst",
    company: "Accenture Malaysia",
    mark: "A",
    logo: "accenture",
    color: "lavender",
    label: "CURRENT ROLE",
    badgeVariant: "success-light",
    points: [
      "Advise advertisers on implementing Meta Pixel, Conversions API (CAPI), and other tracking solutions for reliable conversion measurement.",
      "Audit tracking implementations against requirements, including event setup, parameters, and Pixel–CAPI event deduplication.",
      "Investigate discrepancies between tracking signals and reported conversions, identify likely causes, and recommend next steps.",
      "Translate technical findings into clear guidance and coordinate implementation checks with relevant teams.",
      "Validate event behavior after implementation changes to help confirm tracking is working as expected.",
    ],
  },
  {
    role: "Information Security Digital Data Reviewer",
    company: "Accenture Malaysia",
    mark: "A",
    logo: "accenture",
    color: "lavender",
    label: "PREVIOUS ROLE",
    badgeVariant: "outline",
    points: [
      "Analyzed recurring spam patterns from malicious entities while ensuring policy adherence and security compliance.",
      "Conducted risk assessments of client infrastructure to identify and address cybersecurity vulnerabilities.",
      "Designed and deployed two automation tools to improve operational accuracy and workflow efficiency.",
      "Used data analytics to assess threat trends and support proactive decision-making.",
    ],
  },
  {
    role: "Technical IT Support",
    company: "Atos",
    mark: "at",
    logo: `${import.meta.env.BASE_URL}logos/atos.svg`,
    color: "mint",
    label: "IT SUPPORT",
    badgeVariant: "outline",
    points: [
      "Provided technical support and system troubleshooting to maintain IT performance and customer satisfaction.",
      "Diagnosed and resolved complex IT issues, minimizing downtime and supporting operational continuity.",
      "Worked with cross-functional teams to improve service desk procedures and response times.",
    ],
  },
  {
    role: "Technical IT Support Intern",
    company: "Getronics",
    mark: "G",
    logo: `${import.meta.env.BASE_URL}logos/getronics.png`,
    color: "peach",
    label: "IT SUPPORT",
    badgeVariant: "outline",
    points: [
      "Helped diagnose and troubleshoot IT infrastructure issues to keep day-to-day operations running smoothly.",
      "Managed ticketing workflows for structured issue tracking, prioritization, and resolution.",
      "Provided hands-on support while building a practical technical knowledge base.",
    ],
  },
];

const projects = [
  {
    number: "01",
    icon: Fingerprint,
    tone: "project-lilac",
    label: "PERSONAL PROJECT",
    title: "Android APK analysis",
    description:
      "A self-initiated tool to inspect APK and XAPK files for potentially malicious use of Android permissions.",
    tools: ["Python", "JavaScript"],
    visual: "permission-check",
  },
  {
    number: "02",
    icon: Sparkles,
    tone: "project-mint",
    label: "INTERNAL TOOL",
    title: "A more accurate workflow",
    description:
      "Designed and implemented a new system to replace the previous method, improving workflow task accuracy and efficiency by 20%.",
    tools: ["Apps Script", "JavaScript"],
    visual: "workflow",
  },
  {
    number: "03",
    icon: Wrench,
    tone: "project-peach",
    label: "INTERNAL TOOL",
    title: "Issue response generator",
    description:
      "Built a generator to standardize issue handling, reduce average handling time, and help meet SLA requirements.",
    tools: ["Apps Script", "JavaScript"],
    visual: "generator",
  },
];

const skills = [
  {
    title: "Security & compliance",
    icon: ShieldCheck,
    badges: [
      ["GDPR / PDPA", "info-light"],
      ["Compliance", "success-light"],
      ["NIST Framework", "primary-light"],
    ],
  },
  {
    title: "IT operations",
    icon: BriefcaseBusiness,
    badges: [
      ["Intune", "success-light"],
      ["Microsoft Authenticator", "info-light"],
      ["Batch scripting", "warning-light"],
    ],
  },
  {
    title: "Code & automation",
    icon: Code2,
    badges: [
      ["HTML & CSS", "primary-light"],
      ["JavaScript", "warning-light"],
      ["Python", "success-light"],
      ["SQL", "info-light"],
      ["Apps Script", "primary-light"],
    ],
  },
];

function SectionHeading({ eyebrow, title, description, number }) {
  return (
    <div className="section-heading">
      <div>
        <p className="eyebrow">
          <span className="eyebrow-dot" />
          {eyebrow}
        </p>
        <h2>{title}</h2>
        {description && <p className="section-description">{description}</p>}
      </div>
      <span className="section-number">{number}</span>
    </div>
  );
}

function ProjectVisual({ type }) {
  if (type === "permission-check") {
    return (
      <div className="visual-permissions" aria-hidden="true">
        <span className="permission permission-ok">
          <ShieldCheck size={15} /> CAMERA
        </span>
        <span className="permission permission-alert">
          <span className="permission-dot" /> CONTACTS
        </span>
        <span className="permission permission-ok">
          <ShieldCheck size={15} /> STORAGE
        </span>
        <span className="permission permission-alert">
          <span className="permission-dot" /> SMS ACCESS
        </span>
      </div>
    );
  }

  return (
    <div className={`visual-flow visual-flow-${type}`} aria-hidden="true">
      <span className="flow-node">INPUT</span>
      <span className="flow-line" />
      <span className="flow-node flow-node-active">
        {type === "workflow" ? "CHECK" : "BUILD"}
      </span>
      <span className="flow-line" />
      <span className="flow-node">DONE!</span>
    </div>
  );
}

function App() {
  const [sourceMode, setSourceMode] = useState("app");
  const [acquisitionType, setAcquisitionType] = useState("paid");
  const [pixelEnabled, setPixelEnabled] = useState(true);
  const [capiEnabled, setCapiEnabled] = useState(true);
  const [dedupEnabled, setDedupEnabled] = useState(true);
  const [mmpEnabled, setMmpEnabled] = useState(true);
  const [eventFired, setEventFired] = useState(false);
  const [runNumber, setRunNumber] = useState(0);
  const isAppMode = sourceMode === "app";
  const hasPaidAttribution =
    isAppMode && mmpEnabled && acquisitionType === "paid";
  const channelsOnline = isAppMode
    ? Number(mmpEnabled) + Number(hasPaidAttribution)
    : Number(pixelEnabled) + Number(capiEnabled);
  const routeTotal = 2;
  const countedEvents =
    isAppMode
      ? Number(mmpEnabled)
      : channelsOnline === 2 && dedupEnabled
        ? 1
        : channelsOnline;
  const matchRate = isAppMode
    ? !mmpEnabled
      ? "NONE"
      : acquisitionType === "paid"
        ? "MATCHED"
        : "ORGANIC"
    : channelsOnline === 2
      ? dedupEnabled
        ? "100%"
        : "0%"
      : channelsOnline === 1
        ? "PARTIAL"
        : "0%";
  const outcome = isAppMode
    ? !mmpEnabled
      ? {
          state: "lost",
          title: "Attribution path is off",
          detail: "The app event cannot reach Meta Ads without the MMP.",
          metric: "0 → 0",
          icon: X,
        }
      : acquisitionType === "paid"
      ? {
          state: "clean",
          title: "Attributed postback sent",
          detail: "MMP matches the purchase to its paid campaign and sends a postback to Meta Ads.",
          metric: "1 → 1",
          icon: Check,
        }
      : {
          state: "organic",
          title: "Organic event recorded",
          detail: "MMP logs the purchase as organic; no paid campaign gets credit or a paid postback.",
          metric: "1 → 0",
          icon: Activity,
        }
    : channelsOnline === 0
      ? {
          state: "lost",
          title: "Signal went dark",
          detail: "No delivery paths are on. Nothing reaches the platform.",
          metric: "0 → 0",
          icon: X,
        }
      : channelsOnline === 2 && dedupEnabled
        ? {
            state: "clean",
            title: "Clean match!",
            detail: "Pixel + CAPI copies deduplicated before Meta Ads counts them.",
            metric: "2 → 1",
            icon: Check,
          }
        : channelsOnline === 2
          ? {
              state: "duplicate",
              title: "Duplicate risk",
              detail: "Both copies reach Meta Ads, but there’s no shared event_id.",
              metric: "2 → 2",
              icon: GitMerge,
            }
          : {
              state: "partial",
              title: "Single-path delivery",
              detail: "One route reaches Meta Ads; there’s no backup.",
              metric: "1 → 1",
              icon: Activity,
            };
  const samplePayload = isAppMode
    ? {
        event_name: "Purchase",
        source: "mobile_app",
        acquisition: acquisitionType,
        mmp: mmpEnabled ? "enabled" : "disabled",
        attribution_result: !mmpEnabled
          ? "not_available"
          : !eventFired
            ? "pending"
            : acquisitionType === "paid"
              ? "campaign_matched"
              : "organic",
        platform: "Meta Ads",
        postback_status: !mmpEnabled
          ? "blocked"
          : !eventFired
            ? "pending"
            : hasPaidAttribution
              ? "sent"
              : "not_sent",
      }
    : {
        event_name: "Purchase",
        event_id: "demo_purchase_001",
        source: "website",
        browser_pixel: pixelEnabled ? "enabled" : "disabled",
        server_capi: capiEnabled ? "enabled" : "disabled",
        deduplication:
          pixelEnabled && capiEnabled
            ? dedupEnabled
              ? "shared_event_id"
              : "off"
            : "not_applicable",
        platform: "Meta Ads",
      };
  const platformReached = isAppMode
    ? hasPaidAttribution
    : channelsOnline > 0;
  const mapStatus = !eventFired
    ? "STANDBY"
    : isAppMode && mmpEnabled && acquisitionType === "organic"
      ? "ORGANIC / NO PAID CREDIT"
      : platformReached
        ? isAppMode
          ? "POSTBACK SENT"
          : "SIGNAL SENT"
        : "ROUTE OFF";

  function toggleSetting(setter) {
    setter((enabled) => !enabled);
    setEventFired(false);
  }

  function chooseSourceMode(mode) {
    setSourceMode(mode);
    setEventFired(false);
  }

  function chooseAcquisitionType(type) {
    setAcquisitionType(type);
    setEventFired(false);
  }

  function fireEvent() {
    setEventFired(true);
    setRunNumber((count) => count + 1);
  }

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <header className="site-header">
        <nav className="nav-shell" aria-label="Main navigation">
          <a className="wordmark" href="#home" aria-label="Hakimi Ahmad, home">
            <span className="wordmark-icon">
              <Cat size={19} strokeWidth={2.2} aria-hidden="true" />
            </span>
            <span>Hakimi Ahmad</span>
          </a>
          <div className="nav-links">
            <a href="#experience">Experience</a>
            <a href="#projects">Projects</a>
            <a href="#toolkit">Toolkit</a>
          </div>
          <a className="nav-cta" href="#hello">
            Say hello <ArrowUpRight size={15} />
          </a>
        </nav>
      </header>

      <main id="main">
        <section className="hero section-wrap" id="home">
          <div className="hero-copy">
            <div className="hero-intro">
              <span className="wave" aria-hidden="true">
                ✳
              </span>
              <span>Hi, I’m Hakimi Ahmad — martech tracking analyst</span>
            </div>
            <h1>
              Making marketing signals <span>make sense.</span>
            </h1>
            <p className="hero-description">
              I help make marketing data more trustworthy: advising on Pixel,
              CAPI, and other tracking implementations, auditing event flows,
              and untangling conversion-reporting mysteries.
            </p>
            <div className="hero-actions">
              <a className="button button-primary" href="#projects">
                Explore my work <ArrowDownRight size={17} />
              </a>
              <a className="text-link" href="#experience">
                A little about me <ArrowDown size={15} />
              </a>
            </div>
            <div className="hero-footnote">
              <span className="status-dot" />
              Better signals. Less guesswork.
            </div>
          </div>

          <div
            className="hero-art pipeline-art"
            role="group"
            aria-label="Interactive web and app attribution signal simulator"
          >
            <div className="art-sun" />
            <div className="orbit orbit-one" />
            <div className="orbit orbit-two" />
            <div className="orbit-dot orbit-dot-one" />
            <div className="orbit-dot orbit-dot-two" />
            <div className="signal-card pipeline-card">
              <div className="signal-card-header command-header">
                <span>
                  <Activity size={14} /> SIGNAL CONTROL ROOM
                </span>
                <span
                  className={`command-live ${
                    eventFired ? "is-active" : ""
                  }`}
                >
                  <span className="command-live-dot" />
                  LOCAL SANDBOX
                </span>
              </div>
              <div className="pipeline-intro">
                <div>
                  <span className="command-kicker">CAMPAIGN / 001</span>
                  <h2>Watch the signal travel.</h2>
                  <p>
                    {isAppMode
                      ? "See an MMP attribute an app event and forward its postback."
                      : "Trace a browser + server event into your ad platform."}
                  </p>
                </div>
                <span className="command-event-id">
                  {isAppMode ? "APP" : "WEB"}
                </span>
              </div>
              <div className={`signal-map ${eventFired ? "is-active" : ""}`}>
                <div className="signal-map-heading">
                  <span>
                    {isAppMode ? "APP ATTRIBUTION FLOW" : "WEB EVENT FLOW"}
                  </span>
                  <span>{mapStatus}</span>
                </div>
                <svg
                  className="signal-map-svg"
                  viewBox="0 0 500 200"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                >
                  <defs>
                    <linearGradient
                      id="pixel-route-gradient"
                      x1="0"
                      x2="1"
                    >
                      <stop offset="0" stopColor="#9684ad" stopOpacity=".2" />
                      <stop offset=".5" stopColor="#b6a4d0" stopOpacity="1" />
                      <stop offset="1" stopColor="#b6a4d0" stopOpacity=".3" />
                    </linearGradient>
                    <linearGradient
                      id="capi-route-gradient"
                      x1="0"
                      x2="1"
                    >
                      <stop offset="0" stopColor="#6f8d77" stopOpacity=".2" />
                      <stop offset=".5" stopColor="#a9c1aa" stopOpacity="1" />
                      <stop offset="1" stopColor="#a9c1aa" stopOpacity=".3" />
                    </linearGradient>
                    <linearGradient
                      id="mmp-route-gradient"
                      x1="0"
                      x2="1"
                    >
                      <stop offset="0" stopColor="#d0b38b" stopOpacity=".2" />
                      <stop offset=".5" stopColor="#d0b38b" stopOpacity="1" />
                      <stop offset="1" stopColor="#d0b38b" stopOpacity=".3" />
                    </linearGradient>
                  </defs>
                  {isAppMode ? (
                    <>
                      <path
                        className={`signal-map-path path-app-mmp ${
                          mmpEnabled ? "is-online" : ""
                        }`}
                        d="M 101 100 C 150 100 210 100 260 100"
                      />
                      <path
                        className={`signal-map-path path-mmp-platform ${
                          hasPaidAttribution ? "is-online" : ""
                        }`}
                        d="M 260 100 C 310 100 355 100 397 100"
                      />
                      {eventFired && mmpEnabled && (
                        <circle
                          key={`app-mmp-packet-${runNumber}`}
                          className="signal-map-packet packet-mmp"
                          r="4"
                        >
                          <animateMotion
                            dur=".65s"
                            fill="freeze"
                            path="M 101 100 C 150 100 210 100 260 100"
                          />
                        </circle>
                      )}
                      {eventFired && hasPaidAttribution && (
                        <circle
                          key={`platform-packet-${runNumber}`}
                          className="signal-map-packet packet-platform"
                          r="4"
                        >
                          <animateMotion
                            dur=".65s"
                            begin=".55s"
                            fill="freeze"
                            path="M 260 100 C 310 100 355 100 397 100"
                          />
                        </circle>
                      )}
                    </>
                  ) : (
                    <>
                      <path
                        className={`signal-map-path path-pixel ${
                          pixelEnabled ? "is-online" : ""
                        }`}
                        d="M 101 100 C 153 100 153 48 211 48 S 331 48 397 100"
                      />
                      <path
                        className={`signal-map-path path-capi ${
                          capiEnabled ? "is-online" : ""
                        }`}
                        d="M 101 100 C 153 100 153 152 211 152 S 331 152 397 100"
                      />
                      {eventFired && pixelEnabled && (
                        <circle
                          key={`pixel-packet-${runNumber}`}
                          className="signal-map-packet packet-pixel"
                          r="4"
                        >
                          <animateMotion
                            dur="1.15s"
                            fill="freeze"
                            path="M 101 100 C 153 100 153 48 211 48 S 331 48 397 100"
                          />
                        </circle>
                      )}
                      {eventFired && capiEnabled && (
                        <circle
                          key={`capi-packet-${runNumber}`}
                          className="signal-map-packet packet-capi"
                          r="4"
                        >
                          <animateMotion
                            dur="1.15s"
                            begin=".12s"
                            fill="freeze"
                            path="M 101 100 C 153 100 153 152 211 152 S 331 152 397 100"
                          />
                        </circle>
                      )}
                    </>
                  )}
                </svg>
                <div className="signal-map-node map-source">
                  <span className="map-node-icon">
                    {isAppMode ? (
                      <Fingerprint size={15} />
                    ) : (
                      <ShoppingCart size={15} />
                    )}
                  </span>
                  <span className="map-node-copy">
                    <small>
                      {isAppMode
                        ? acquisitionType === "paid"
                          ? "PAID"
                          : "ORGANIC"
                        : "WEBSITE"}
                    </small>
                    <strong>Purchase</strong>
                  </span>
                  <span className="map-node-light is-online" />
                </div>
                {isAppMode ? (
                  <button
                    className={`signal-map-node map-mmp ${
                      mmpEnabled ? "is-online" : ""
                    }`}
                    type="button"
                    aria-pressed={mmpEnabled}
                    aria-label={`MMP attribution ${mmpEnabled ? "on" : "off"}`}
                    onClick={() => toggleSetting(setMmpEnabled)}
                  >
                    <span className="map-node-icon">
                      <GitMerge size={15} />
                    </span>
                    <span className="map-node-copy">
                      <small>
                        {mmpEnabled
                          ? acquisitionType === "paid"
                            ? "PAID MATCH"
                            : "ORGANIC"
                          : "OFFLINE"}
                      </small>
                      <strong>MMP</strong>
                    </span>
                    <span
                      className={`map-node-light ${
                        mmpEnabled ? "is-online" : ""
                      }`}
                    />
                  </button>
                ) : (
                  <>
                    <button
                      className={`signal-map-node map-pixel ${
                        pixelEnabled ? "is-online" : ""
                      }`}
                      type="button"
                      aria-pressed={pixelEnabled}
                      aria-label={`Browser Pixel ${pixelEnabled ? "on" : "off"}`}
                      onClick={() => toggleSetting(setPixelEnabled)}
                    >
                      <span className="map-node-icon">
                        <MousePointerClick size={15} />
                      </span>
                      <span className="map-node-copy">
                        <small>BROWSER</small>
                        <strong>Pixel</strong>
                      </span>
                      <span
                        className={`map-node-light ${
                          pixelEnabled ? "is-online" : ""
                        }`}
                      />
                    </button>
                    <button
                      className={`signal-map-node map-capi ${
                        capiEnabled ? "is-online" : ""
                      }`}
                      type="button"
                      aria-pressed={capiEnabled}
                      aria-label={`Server CAPI ${capiEnabled ? "on" : "off"}`}
                      onClick={() => toggleSetting(setCapiEnabled)}
                    >
                      <span className="map-node-icon">
                        <Server size={15} />
                      </span>
                      <span className="map-node-copy">
                        <small>SERVER</small>
                        <strong>CAPI</strong>
                      </span>
                      <span
                        className={`map-node-light ${
                          capiEnabled ? "is-online" : ""
                        }`}
                      />
                    </button>
                  </>
                )}
                <div
                  className={`signal-map-node map-platform ${
                    platformReached ? "is-reached" : ""
                  }`}
                >
                  <span className="map-platform-orbit">
                    <Activity size={16} />
                  </span>
                  <span className="map-node-copy">
                    <small>PLATFORM</small>
                    <strong>Meta Ads</strong>
                  </span>
                  <span
                    className={`map-node-light ${
                      platformReached ? "is-online" : ""
                    }`}
                  />
                </div>
                {eventFired && (
                  <span className="map-run-stamp">
                    TEST {String(runNumber).padStart(2, "0")}
                  </span>
                )}
              </div>
              <div className="command-control-label">
                <span>DATA FLOW</span>
                <span>CHOOSE SOURCE</span>
              </div>
              <div className="flow-modes" role="group" aria-label="Data flow">
                {[
                  { id: "web", title: "WEB", detail: "Pixel + CAPI" },
                  { id: "app", title: "MOBILE APP", detail: "MMP attribution" },
                ].map((mode) => (
                  <button
                    className={sourceMode === mode.id ? "is-selected" : ""}
                    key={mode.id}
                    type="button"
                    aria-pressed={sourceMode === mode.id}
                    onClick={() => chooseSourceMode(mode.id)}
                  >
                    <strong>{mode.title}</strong>
                    <small>{mode.detail}</small>
                  </button>
                ))}
              </div>
              {isAppMode && (
                <>
                  <div className="command-control-label acquisition-label">
                    <span>ACQUISITION SIGNAL</span>
                    <span>CHOOSE SCENARIO</span>
                  </div>
                  <div
                    className="acquisition-options"
                    role="group"
                    aria-label="App acquisition scenario"
                  >
                    {[
                      {
                        id: "paid",
                        title: "PAID CAMPAIGN",
                        detail: "Matched ad click",
                      },
                      {
                        id: "organic",
                        title: "ORGANIC",
                        detail: "No paid click",
                      },
                    ].map((scenario) => (
                      <button
                        className={
                          acquisitionType === scenario.id ? "is-selected" : ""
                        }
                        key={scenario.id}
                        type="button"
                        aria-pressed={acquisitionType === scenario.id}
                        onClick={() =>
                          chooseAcquisitionType(scenario.id)
                        }
                      >
                        <strong>{scenario.title}</strong>
                        <small>{scenario.detail}</small>
                      </button>
                    ))}
                  </div>
                </>
              )}
              {isAppMode ? (
                <button
                  className={`pipeline-dedup ${
                    mmpEnabled ? "is-enabled" : ""
                  }`}
                  type="button"
                  aria-pressed={mmpEnabled}
                  onClick={() => toggleSetting(setMmpEnabled)}
                >
                  <span className="pipeline-dedup-icon">
                    <GitMerge size={15} />
                  </span>
                  <span className="pipeline-route-copy">
                    <strong>MMP attribution</strong>
                    <small>match campaign or record organic</small>
                  </span>
                  <span className="pipeline-switch">
                    {mmpEnabled ? "ON" : "OFF"}
                  </span>
                </button>
              ) : (
                <button
                  className={`pipeline-dedup ${
                    dedupEnabled ? "is-enabled" : ""
                  }`}
                  type="button"
                  aria-pressed={dedupEnabled}
                  onClick={() => toggleSetting(setDedupEnabled)}
                >
                  <span className="pipeline-dedup-icon">
                    <GitMerge size={15} />
                  </span>
                  <span className="pipeline-route-copy">
                    <strong>Shared event_id</strong>
                    <small>deduplicate browser + server</small>
                  </span>
                  <span className="pipeline-switch">
                    {dedupEnabled ? "ON" : "OFF"}
                  </span>
                </button>
              )}
              <div className="command-metrics" aria-live="polite">
                <div>
                  <small>ROUTES</small>
                  <strong>
                    {eventFired ? `${channelsOnline}/${routeTotal}` : "—"}
                  </strong>
                </div>
                <div>
                  <small>EVENTS COUNTED</small>
                  <strong>{eventFired ? countedEvents : "—"}</strong>
                </div>
                <div>
                  <small>{isAppMode ? "ATTRIBUTION" : "DEDUP MATCH"}</small>
                  <strong>{eventFired ? matchRate : "—"}</strong>
                </div>
              </div>
              <button
                className="pipeline-fire"
                type="button"
                onClick={fireEvent}
              >
                <Send size={14} />
                {eventFired
                  ? `Run ${isAppMode ? "app purchase" : "Purchase"} again`
                  : `Launch ${isAppMode ? "app purchase" : "Purchase"}`}
                <ArrowRight size={14} />
              </button>
              <div
                className={`pipeline-result ${
                  eventFired ? `is-${outcome.state}` : "is-idle"
                }`}
                role="status"
                aria-live="polite"
              >
                <span className="pipeline-result-icon">
                  {eventFired ? <outcome.icon size={14} /> : <Sparkles size={14} />}
                </span>
                <span className="pipeline-result-copy">
                  <strong>
                    {eventFired ? outcome.title : "Ready to send"}
                  </strong>
                  <small>
                    {eventFired
                      ? outcome.detail
                      : "A safe simulation — no data leaves this page."}
                  </small>
                </span>
                <span className="pipeline-result-metric">
                  {eventFired ? outcome.metric : "—"}
                </span>
              </div>
              <details className="payload-inspector">
                <summary>
                  <Code2 size={13} />
                  <span>Inspect mock payload</span>
                  <span className="payload-format">JSON</span>
                </summary>
                <pre>
                  <code>{JSON.stringify(samplePayload, null, 2)}</code>
                </pre>
              </details>
            </div>
          </div>

          <a className="scroll-cue" href="#experience">
            <span className="scroll-cue-line" />
            Scroll to explore
          </a>
        </section>

        <section className="section-wrap section-block experience-section" id="experience">
          <SectionHeading
            eyebrow="The path so far"
            title="Experience that adds up."
            description="A little of this, a lot of learning, and always a reason to make the next thing better."
            number="01"
          />
          <div className="experience-list">
            {experience.map((item) => (
              <article
                className="experience-card"
                key={`${item.company}-${item.role}`}
              >
                <div
                  className={`company-mark mark-${item.color} ${
                    item.logo !== "accenture" ? "company-mark-image" : ""
                  }`}
                >
                  {item.logo === "accenture" ? (
                    <svg
                      className="accenture-logo-mark"
                      viewBox="0 0 48 48"
                      aria-label="Accenture"
                      role="img"
                    >
                      <path d="M12 6v11l14 7-14 7v11l25-13v-10L12 6z" />
                    </svg>
                  ) : item.logo ? (
                    <img
                      className="company-logo-image"
                      src={item.logo}
                      alt={`${item.company} logo`}
                    />
                  ) : (
                    item.mark
                  )}
                </div>
                <div className="experience-content">
                  <div className="experience-topline">
                    <div>
                      <p className="experience-company">{item.company}</p>
                      <h3>{item.role}</h3>
                    </div>
                    <Badge
                      variant={item.badgeVariant}
                      radius="full"
                    >
                      {item.label}
                    </Badge>
                  </div>
                  <ul>
                    {item.points.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="projects-section" id="projects">
          <div className="section-wrap section-block">
            <SectionHeading
              eyebrow="A few things I’ve made"
              title="Small tools, real impact."
              description="From a curious side project to tools that make the workday flow a little better."
              number="02"
            />
            <div className="project-grid">
              {projects.map((project) => {
                const Icon = project.icon;
                return (
                  <article className="project-card" key={project.number}>
                    <div className={`project-visual ${project.tone}`}>
                      <div className="project-visual-top">
                        <span className="project-number">{project.number}</span>
                        <span className="project-icon">
                          <Icon size={18} />
                        </span>
                      </div>
                      <ProjectVisual type={project.visual} />
                      <span className="visual-decoration" aria-hidden="true">
                        ✳
                      </span>
                    </div>
                    <div className="project-details">
                      <p className="project-label">{project.label}</p>
                      <h3>{project.title}</h3>
                      <p className="project-description">
                        {project.description}
                      </p>
                      <div className="project-tags">
                        {project.tools.map((tool, index) => (
                          <Badge
                            key={tool}
                            variant={index === 0 ? "secondary" : "outline"}
                            radius="full"
                          >
                            {tool}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        <section className="section-wrap section-block toolkit-section" id="toolkit">
          <SectionHeading
            eyebrow="Things in my toolkit"
            title="The practical stuff."
            description="A mix of security know-how, IT fundamentals, and tools for making things happen."
            number="03"
          />
          <div className="toolkit-grid">
            {skills.map((group) => {
              const Icon = group.icon;
              return (
                <article className="toolkit-card" key={group.title}>
                  <div className="toolkit-card-icon">
                    <Icon size={20} />
                  </div>
                  <h3>{group.title}</h3>
                  <div className="toolkit-badges">
                    {group.badges.map(([label, variant]) => (
                      <Badge key={label} variant={variant} radius="full">
                        {label}
                      </Badge>
                    ))}
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        <section className="hello-section section-wrap" id="hello">
          <div className="hello-spark" aria-hidden="true">
            ✳
          </div>
          <div>
            <p className="eyebrow">That’s the short version</p>
            <h2>Thanks for stopping by.</h2>
            <p>
              Good security is a team effort—and there’s always something new
              to learn.
            </p>
          </div>
          <a className="hello-back" href="#home">
            Back to the top <ArrowUpRight size={16} />
          </a>
        </section>
      </main>

      <footer className="site-footer section-wrap">
        <a
          className="wordmark"
          href="#home"
          aria-label="Hakimi Ahmad, back to top"
        >
          <span className="wordmark-icon">
            <Cat size={17} strokeWidth={2.2} aria-hidden="true" />
          </span>
          <span>Hakimi Ahmad</span>
        </a>
        <p>Made with curiosity and a little bit of code.</p>
        <span>© {new Date().getFullYear()} Hakimi Ahmad</span>
      </footer>
    </>
  );
}

export default App;
