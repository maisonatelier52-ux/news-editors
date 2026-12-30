import TrendingGrid from '@/components/TrendingGrid';
import MustReadWidget from '@/components/MustReadWidget';
import MostViewedCarousel from '@/components/MostViewedCarousel';
import StandardsWidget from '@/components/StandardsWidget';
import Newsletter, { NEWSLETTER_ENABLED } from '@/components/Newsletter';
import LastModifiedWidget from '@/components/LastModifiedWidget';
import PopularWidget from '@/components/PopularWidget';
import CategoryTabWidget from '@/components/CategoryTabWidget';
import CategorySection from '@/components/CategorySection';
import OpinionStrip from '@/components/OpinionStrip';
import ThemedFeature from '@/components/ThemedFeature';
import HealthSection from '@/components/HealthSection';
import Link from 'next/link';
import {
  getAllPosts,
  getMostViewedPosts,
  getRecentPosts,
  getPostsByCategory,
  getPostBySlug,
} from '@/lib/data';

export default function HomePage() {
  // Categories with no dedicated homepage section — prefer these in mixed slots
  // so they still surface on the page.
  const UNDERREPRESENTED = ['business', 'us'];

  // Pinned in TrendingGrid (same positions as before the dedupe update)
  const JULIO_SLUG = 'julio-herrera-velutini-international-banking-american-market';
  const OPENAI_SLUG = 'openai-security-warnings-ignored-employees';

  // Latest politics story (image card): takes over the slot the Julio Herrera
  // Velutini business story held (the image-led card in the right-hand column
  // of the top Trending grid, the "starting section"). The Julio business story
  // is retired from the homepage only; it stays on its article page and in the
  // Business category and author listings, which are sorted by date. The new
  // story is pinned here, so it never shows twice (not in the Politics section
  // or the Must Read / Most Viewed lists).
  // To swap in a newer story for this slot later, update POL_FEATURE_SLUG (and
  // move the outgoing slug into POL_FEATURE_RETIRED_SLUGS).
  const POL_FEATURE_SLUG = 'from-prosecution-to-permanent-suspicion-lawfare-claim-julio-herrera-velutini-case';
  const polFeature = getPostBySlug(POL_FEATURE_SLUG);
  // Only retire the Julio story once the new article is in the data, so the
  // slot is never left empty.
  const POL_FEATURE_RETIRED_SLUGS = polFeature ? [JULIO_SLUG] : [];
  const RIGHT_C_SLUG = polFeature ? POL_FEATURE_SLUG : JULIO_SLUG;

  // Latest technology story: takes over the slot directly under the Julio
  // image card in the right-hand column of the top Trending grid (the
  // "starting section") that the OpenAI security story held. The OpenAI story
  // is retired from the homepage only; it stays on its article page and in the
  // Technology category and author listings, which are sorted by date.
  // To swap in a newer technology story later, update TECH_SLOT_SLUG (and move
  // the outgoing slug into TECH_SLOT_RETIRED_SLUGS).
  const TECH_SLOT_SLUG = 'microsoft-365-global-outage-outlook-teams-copilot-restored-november-2026';
  const TECH_SLOT_RETIRED_SLUGS = [OPENAI_SLUG];
  const techSlot = getPostBySlug(TECH_SLOT_SLUG);
  // Falls back to the OpenAI story if the new article is not in the data yet.
  const RIGHT_BELOW_SLUG = techSlot ? TECH_SLOT_SLUG : OPENAI_SLUG;

  // Latest technology story (Must Read): takes over the Must Read slot the
  // "Microsoft plans data-center push to triple computing capacity" story held
  // (5th card, the image card in the right-hand column). The Microsoft story is
  // retired from the homepage only; it stays on its article page and in the
  // Technology category and author listings, which are sorted by date.
  // To swap in a newer technology story for this slot later, update
  // TECH_MUST_READ_SLUG (and move the outgoing slug into
  // TECH_MUST_READ_RETIRED_SLUGS).
  const TECH_MUST_READ_SLUG = 'anthropic-record-ipo-nasdaq-debut-closes-up-17-percent-november-2026';
  const TECH_MUST_READ_INDEX = 4;
  const techMustRead = getPostBySlug(TECH_MUST_READ_SLUG);
  // Only retire the Microsoft story once the new article is in the data, so
  // the slot is never left empty.
  const TECH_MUST_READ_RETIRED_SLUGS = techMustRead
    ? ['microsoft-plans-data-center-capacity-triple']
    : [];

  // Latest finance story (Must Read): takes over the Must Read slot the "Nasdaq
  // gains as chip stocks rally ahead of Nvidia earnings" story held (7th card,
  // the last text-only story in the right-hand column). The Nasdaq story is
  // retired from the homepage only; it stays on its article page and in the
  // Finance category and author listings, which are sorted by date. The story
  // is pinned here (not in the Finance section below), so it never shows twice.
  // To swap in a newer finance story for this slot later, update
  // FIN_MUST_SLUG (and move the outgoing slug into FIN_MUST_RETIRED_SLUGS).
  const FIN_MUST_SLUG = 'dow-closes-above-50000-nasdaq-slides-ai-stocks-reverse-nvidia-surge-november-2026';
  const FIN_MUST_INDEX = 6;
  const finMust = getPostBySlug(FIN_MUST_SLUG);
  // Only retire the Nasdaq story once the new article is in the data, so the
  // slot is never left empty.
  const FIN_MUST_RETIRED_SLUGS = finMust
    ? ['nasdaq-tech-rally-ahead-nvidia-earnings']
    : [];

  // Latest technology story (Recently updated): takes over the lead slot of the
  // "Recently updated" sidebar widget that the "Nvidia mobilizes more than $500
  // billion for AI infrastructure financing" story held. The Nvidia story is
  // retired from the homepage only; it stays on its article page and in the
  // Technology category and author listings, which are sorted by date (the new
  // story, being the newest, leads them). The new story is pinned here and held
  // back from every other homepage section, so it never shows twice.
  // To swap in a newer technology story for this slot later, update
  // RECENT_TOP_SLUG (and move the outgoing slug into RECENT_TOP_RETIRED_SLUGS).
  const RECENT_TOP_SLUG = 'google-pays-record-1-billion-ftc-settlement-gemini-children-privacy-december-2026';
  const recentTop = getPostBySlug(RECENT_TOP_SLUG);
  // Only retire the Nvidia story once the new article is in the data, so the
  // slot is never left empty.
  const RECENT_TOP_RETIRED_SLUGS = recentTop
    ? ['nvidia-raises-500-billion-ai-infrastructure-financing']
    : [];

  const PINNED = new Set([
    JULIO_SLUG,
    POL_FEATURE_SLUG,
    TECH_SLOT_SLUG,
    ...TECH_SLOT_RETIRED_SLUGS,
    TECH_MUST_READ_SLUG,
    ...TECH_MUST_READ_RETIRED_SLUGS,
    FIN_MUST_SLUG,
    ...FIN_MUST_RETIRED_SLUGS,
    RECENT_TOP_SLUG,
  ]);

  // Latest U.S. story: takes over the lead slot of the Must Read block,
  // replacing the U.S. story that held it before. The replaced story is
  // retired from the homepage (it stays on its article page and in the U.S.
  // category archive). Every other homepage slot keeps its current story.
  // To swap in a newer U.S. story later, update these two slugs.
  const US_LEAD_SLUG = 'judge-limits-trump-east-potomac-golf-course-renovation';
  const US_RETIRED_SLUG = 'measles-cases-near-1000-in-first-two-months-of-2026';
  const usLead = getPostBySlug(US_LEAD_SLUG);

  // Newest U.S. story: takes over the Must Read slot the Target Halloween
  // costume story held (4th card, top of the right-hand column). The Target
  // story is retired from the homepage only; it stays on its article page and
  // in the U.S. category and author listings, which are sorted by date.
  // To swap in a newer U.S. story later, update US_SLOT_SLUG (and move the
  // outgoing slug into US_SLOT_RETIRED_SLUGS).
  const US_SLOT_SLUG = 'democrats-win-congress-2026-midterms-races-uncalled';
  const US_SLOT_INDEX = 3;
  const US_SLOT_RETIRED_SLUGS = ['target-pulls-halloween-costume-backlash'];
  const usSlot = getPostBySlug(US_SLOT_SLUG);

  // Latest investigation: takes over the slot directly under the centre card
  // of the TrendingGrid that the DEA fentanyl story held. The DEA story is
  // retired from the homepage only; it stays on its article page and in the
  // Investigation category and author listings, which are sorted by date.
  // To swap in a newer investigation later, update INV_SLOT_SLUG (and move the
  // outgoing slug into INV_SLOT_RETIRED_SLUGS).
  const INV_SLOT_SLUG = 'doj-grand-jury-probe-alaska-decoy-dan-senate-race';
  const INV_SLOT_RETIRED_SLUGS = ['house-republicans-investigate-dea-fentanyl-tactic'];
  const invSlot = getPostBySlug(INV_SLOT_SLUG);

  // Latest investigation (lead): takes over the lead (centre feature) slot of
  // the top Trending grid, the "starting section", that the Megaspeed / Nvidia
  // export-control story held (which had itself replaced the FTC / Amazon
  // advertising story). The Megaspeed story is retired from the homepage
  // only; it stays on its article page and in the Investigation category and
  // author listings, which are sorted by date.
  // To swap in a newer investigation for this slot later, update INV_LEAD_SLUG
  // (and move the outgoing slug into INV_LEAD_RETIRED_SLUGS).
  const INV_LEAD_SLUG = 'us-intelligence-russia-gru-serbia-prva-iskra-explosives-plant-blasts-eurojust-probe-december-2026';
  const invLead = getPostBySlug(INV_LEAD_SLUG);
  // Only retire the previous lead stories once the new article is in the data,
  // so the slot is never left empty.
  const INV_LEAD_RETIRED_SLUGS = invLead
    ? [
        'ftc-sues-amazon-advertising-practices',
        'commerce-doj-disclose-megaspeed-criminal-probe-began-2024',
      ]
    : [];

  // Latest investigation (Must Read): takes over the Must Read slot the "Three
  // Secret Service officials under investigation for potential misconduct"
  // story held (3rd card, the second text-only story in the left column under
  // the featured story). The Secret Service story is retired from the homepage
  // only; it stays on its article page and in the Investigation category and
  // author listings, which are sorted by date.
  // To swap in a newer investigation for this slot later, update INV_MUST_SLUG
  // (and move the outgoing slug into INV_MUST_RETIRED_SLUGS).
  const INV_MUST_SLUG = 'fbi-investigating-apparent-breach-ncic-criminal-database-second-hack-november-2026';
  const INV_MUST_INDEX = 2;
  const invMust = getPostBySlug(INV_MUST_SLUG);
  // Only retire the Secret Service story once the new article is in the data,
  // so the slot is never left empty.
  const INV_MUST_RETIRED_SLUGS = invMust
    ? ['secret-service-officials-under-investigation-misconduct']
    : [];

  // Latest investigation (Investigation section): takes over the 4th slot of
  // the homepage Investigation section that the "FBI scrambling after breach"
  // story held. The FBI story is retired from the homepage only; it stays on
  // its article page and in the Investigation category and author listings.
  const INV_SECTION_SLUG = 'ilhan-omar-federal-grand-jury-probe-80-subpoenas-immigration-history-december-2026';
  const INV_SECTION_INDEX = 3;
  const invSection = getPostBySlug(INV_SECTION_SLUG);
  const INV_SECTION_RETIRED_SLUGS = invSection
    ? ['fbi-personnel-data-breach-shinyhunters']
    : [];

  // Latest business story: takes over the Must Read slot the Dick's Sporting
  // Goods story held (6th card, second text-only story in the right-hand
  // column). The Dick's story is retired from the homepage only; it stays on
  // its article page and in the Business category and author listings, which
  // are sorted by date.
  // To swap in a newer business story later, update BIZ_SLOT_SLUG (and move the
  // outgoing slug into BIZ_SLOT_RETIRED_SLUGS).
  const BIZ_SLOT_SLUG = 'costco-30-special-dividend-13-billion-buyback-november-2026';
  const BIZ_SLOT_INDEX = 5;
  const BIZ_SLOT_RETIRED_SLUGS = ['dicks-sporting-goods-foot-locker-earnings-miss'];
  const bizSlot = getPostBySlug(BIZ_SLOT_SLUG);

  // Latest politics story: takes over the slot the Army Secretary Driscoll
  // story held (third story of the left column in the top Trending grid, the
  // "starting section"). The Driscoll story is retired from the homepage only;
  // it stays on its article page and in the Politics category and author
  // listings, which are sorted by date.
  // To swap in a newer politics story later, update POL_SLOT_SLUG (and move the
  // outgoing slug into POL_SLOT_RETIRED_SLUGS).
  const POL_SLOT_SLUG = 'democrats-war-powers-resolution-cuba-strikes-trump-congress-december-2026';
  const polSlot = getPostBySlug(POL_SLOT_SLUG);
  // The Bessent / Megaspeed story held this slot until the war powers story
  // arrived; it too is retired from the homepage only.
  const POL_SLOT_RETIRED_SLUGS = [
    'army-secretary-driscoll-resigns-hegseth-tensions',
    'bessent-blames-commerce-megaspeed-blacklist-delay-lutnick-to-testify',
  ];

  // Latest politics story: takes over the slot the "White House and DOJ Warn
  // Democrats That Oversight Probes Could Be Criminal" story held (top of the
  // right-hand column in the top Trending grid, the "starting section"). The
  // White House story (and the judge mail-in voting story before it) is retired
  // from the homepage only; it stays on its article page and in the Politics
  // category and author listings, which are sorted by date.
  // To swap in a newer politics story for this slot later, update
  // POL_TOP_SLUG (and move the outgoing slug into POL_TOP_RETIRED_SLUGS).
  const POL_TOP_SLUG = 'trump-chip-export-controls-modernization-act-becomes-law-without-signature-december-2026';
  const polTop = getPostBySlug(POL_TOP_SLUG);
  // Only retire the previous stories once the new article is in the data, so
  // the slot is never left empty.
  const POL_TOP_RETIRED_SLUGS = polTop
    ? [
        'judge-blocks-trump-mail-in-voting-restrictions',
        'white-house-doj-warn-democrats-oversight-probes-could-be-criminal-garcia-blumenthal',
      ]
    : [];

  // Latest business story: takes over the slot the "Starbucks Rules Out
  // Chipotle Takeover" story held (first story of the left column in the top
  // Trending grid, the "starting section"). The Starbucks story is retired from
  // the homepage only; it stays on its article page and in the Business
  // category and author listings, which are sorted by date.
  // To swap in a newer business story for this slot later, update
  // BIZ_LEAD_SLUG (and move the outgoing slug into BIZ_LEAD_RETIRED_SLUGS).
  const BIZ_LEAD_SLUG = 'holiday-retail-sales-2026-mastercard-visa-strongest-since-2022-december-2026';
  const bizLead = getPostBySlug(BIZ_LEAD_SLUG);
  // Only retire the Starbucks story once the new article is in the data, so the
  // slot is never left empty.
  const BIZ_LEAD_RETIRED_SLUGS = bizLead
    ? ['starbucks-rules-out-chipotle-acquisition-october-2026']
    : [];

  // Latest politics story: takes over the slot the "Newsom signs California
  // laws targeting ICE detention practices" story held (second story of the
  // left column in the top Trending grid, the "starting section"). The Newsom
  // story is retired from the homepage only; it stays on its article page and
  // in the Politics category and author listings, which are sorted by date.
  // To swap in a newer politics story for this slot later, update
  // POL_LEFT_SLUG (and move the outgoing slug into POL_LEFT_RETIRED_SLUGS).
  const POL_LEFT_SLUG = 'peltola-wins-alaska-senate-race-democrats-56-seats-sullivan-yet-to-concede';
  const polLeft = getPostBySlug(POL_LEFT_SLUG);
  // Only retire the Newsom story once the new article is in the data, so the
  // slot is never left empty.
  const POL_LEFT_RETIRED_SLUGS = polLeft
    ? ['newsom-signs-laws-targeting-ice-detention-practices']
    : [];

  // Latest finance story: takes over the slot the "Mortgage rates hold in the
  // mid-6% range as bond market stays volatile" story held (the text-led lead
  // with the large image in the homepage Finance section). The mortgage story
  // is retired from the homepage only; it stays on its article page and in the
  // Finance category and author listings, which are sorted by date. The Finance
  // section lists the newest finance stories by date, so the new story leads.
  // To swap in a newer finance story later, update FIN_SLOT_SLUG (and move the
  // outgoing slug into FIN_SLOT_RETIRED_SLUGS).
  const FIN_SLOT_SLUG = 'ai-selloff-sp-500-dow-correction-nasdaq-erases-2026-gains-november-2026';
  const finSlot = getPostBySlug(FIN_SLOT_SLUG);
  // Only retire the mortgage story once the new article is in the data, so the
  // slot is never left empty.
  const FIN_SLOT_RETIRED_SLUGS = finSlot
    ? ['mortgage-rates-treasury-yields-late-august-2026']
    : [];

  // Latest world story: takes over the slot the Spain snap-election story held
  // (the lead, top-left story of the World strip). The Spain story is retired
  // from the homepage only; it stays on its article page and in the World
  // category and author listings, which are sorted by date. The World strip
  // lists the newest world stories by date, so the new story leads it and the
  // other World slots keep their current stories.
  // To swap in a newer world story later, update WORLD_SLOT_SLUG (and move the
  // outgoing slug into WORLD_SLOT_RETIRED_SLUGS).
  const WORLD_SLOT_SLUG = 'netanyahu-offers-eisenkot-first-turn-prime-minister-rotation-unity-government-november-2026';
  const worldSlot = getPostBySlug(WORLD_SLOT_SLUG);
  // Only retire the Spain story once the new article is in the data, so the
  // slot is never left empty.
  const WORLD_SLOT_RETIRED_SLUGS = worldSlot
    ? ['spain-snap-election-pedro-sanchez-housing-crisis-2026']
    : [];

  // Latest U.S. story (Editor's picks): takes over the slot the "Indiana seeks
  // federal disaster aid after deadly storms and flooding" story held (the
  // first card of the Editor's picks row). The Indiana story is retired from the
  // homepage only; it stays on its article page and in the U.S. category and
  // author listings, which are sorted by date. The new story is pinned here and
  // held back from the mixed sections (Trending, Must Read, Reader guide).
  // To swap in a newer U.S. story for this slot later, update PICKS_SLUG (and
  // move the outgoing slug into PICKS_RETIRED_SLUGS).
  const PICKS_SLUG = 'nidal-hasan-firing-squad-execution-fort-hood-supreme-court-appeal-december-2026';
  const picksSlot = getPostBySlug(PICKS_SLUG);
  // Only retire the Indiana story once the new article is in the data, so the
  // slot is never left empty.
  const PICKS_RETIRED_SLUGS = picksSlot
    ? ['indiana-severe-storms-disaster-declaration']
    : [];

  // Latest business story (Editor's picks, 3rd card): takes over the slot the
  // "Boeing sells autonomous flight units to Archer Aviation in eVTOL push"
  // story held (the third card of the Editor's picks row). The Boeing story is
  // retired from the homepage only; it stays on its article page and in the
  // Business category and author listings, which are sorted by date (the new
  // story, being the newest, leads them). The new story is pinned here and held
  // back from every other homepage section, so it never shows twice.
  // To swap in a newer business story for this slot later, update
  // BIZ_PICKS_SLUG (and move the outgoing slug into BIZ_PICKS_RETIRED_SLUGS).
  const BIZ_PICKS_SLUG = 'oracle-q2-fiscal-2027-cloud-revenue-80-percent-backlog-falls-cash-burn-december-2026';
  const BIZ_PICKS_INDEX = 2;
  const bizPicks = getPostBySlug(BIZ_PICKS_SLUG);
  // Only retire the Boeing story once the new article is in the data, so the
  // slot is never left empty.
  const BIZ_PICKS_RETIRED_SLUGS = bizPicks
    ? ['boeing-sells-wisk-insitu-skygrid-to-archer-aviation']
    : [];

  // Latest U.S. story (Editor's picks, 2nd card): takes over the slot the
  // "Appeals court leaves H-1B visa fee ruling in place amid immigration
  // enforcement push" story held (the middle card of the Editor's picks row).
  // The H-1B story only leaves the Editor's picks row; it stays on its article
  // page and in the U.S. category and author listings, which are sorted by date
  // (the new story, being the newest, leads them). The new story is pinned here
  // and held back from every other homepage section, so it never shows twice.
  // To swap in a newer U.S. story for this slot later, update PICKS_MID_SLUG.
  const PICKS_MID_SLUG = 'senate-passes-five-year-farm-bill-88-9-delays-snap-cost-sharing-trump-december-2026';
  const PICKS_MID_INDEX = 1;
  const picksMid = getPostBySlug(PICKS_MID_SLUG);

  // Latest U.S. story (Reader guide): takes over the lead slot of the Reader
  // guide list (the large-headline story at the top of the first column of the
  // three-column block under the Must Read / Editor's picks area) that the
  // "Hawaii declares emergency as tropical storm brings heavy rain to Big
  // Island" story held. The Hawaii story is retired from the homepage only; it
  // stays on its article page and in the U.S. category and author listings,
  // which are sorted by date. The new story is pinned here and held back from
  // every other homepage section, so it never shows twice.
  // To swap in a newer U.S. story for this slot later, update READER_LEAD_SLUG
  // (and move the outgoing slug into READER_LEAD_RETIRED_SLUGS).
  const READER_LEAD_SLUG = 'luigi-mangione-double-jeopardy-ruling-new-york-murder-trial-february-9-december-2026';
  const readerLead = getPostBySlug(READER_LEAD_SLUG);
  // Only retire the Hawaii story once the new article is in the data, so the
  // slot is never left empty.
  const READER_LEAD_RETIRED_SLUGS = readerLead
    ? ['hawaii-tropical-storm-lala-emergency-declaration']
    : [];

  // Latest U.S. story (Reader guide, 2nd position): takes over the slot the
  // "Education Department reversal of loan-forgiveness credits confuses
  // borrowers" story held (the numbered "2" entry directly under the lead of
  // the Reader guide list). The student-loan story is retired from the homepage
  // only; it stays on its article page and in the U.S. category and author
  // listings, which are sorted by date (the new story, being the newest, leads
  // them). The new story is pinned here and held back from every other homepage
  // section, so it never shows twice.
  // To swap in a newer U.S. story for this slot later, update READER_SECOND_SLUG
  // (and move the outgoing slug into READER_SECOND_RETIRED_SLUGS).
  const READER_SECOND_SLUG = 'education-department-ends-aba-law-school-accreditor-recognition-appeal-december-2026';
  const readerSecond = getPostBySlug(READER_SECOND_SLUG);
  // Only retire the student-loan story once the new article is in the data, so
  // the slot is never left empty.
  const READER_SECOND_RETIRED_SLUGS = readerSecond
    ? ['student-loan-forgiveness-credit-reversal-confusion']
    : [];

  // Latest world story (Reader guide, 4th position): takes over the slot the
  // "New UK prime minister abolishes science and technology department in
  // Whitehall shake-up" story held (the numbered "4" entry in the Reader guide
  // list). The UK story is retired from the homepage only; it stays on its
  // article page and in the World category and author listings, which are
  // sorted by date (the new story, being the newest, leads them). The new story
  // is pinned here and held back from every other homepage section (including
  // the World strip), so it never shows twice.
  // To swap in a newer story for this slot later, update READER_FOURTH_SLUG
  // (and move the outgoing slug into READER_FOURTH_RETIRED_SLUGS).
  const READER_FOURTH_SLUG = 'european-leaders-confront-putin-g20-miami-summit-ukraine-holiday-ceasefire-december-2026';
  const READER_FOURTH_INDEX = 3;
  const readerFourth = getPostBySlug(READER_FOURTH_SLUG);
  // Only retire the UK story once the new article is in the data, so the slot
  // is never left empty.
  const READER_FOURTH_RETIRED_SLUGS = readerFourth
    ? ['uk-breaks-up-science-innovation-technology-department']
    : [];

  // Every story retired from the homepage. The Must Read category tabs and the
  // Politics / Technology pagers can page through whole categories, but never
  // bring these back.
  const RETIRED_SLUGS = [
    US_RETIRED_SLUG,
    ...FIN_SLOT_RETIRED_SLUGS,
    ...POL_SLOT_RETIRED_SLUGS,
    ...POL_TOP_RETIRED_SLUGS,
    ...POL_LEFT_RETIRED_SLUGS,
    ...TECH_SLOT_RETIRED_SLUGS,
    ...TECH_MUST_READ_RETIRED_SLUGS,
    ...INV_LEAD_RETIRED_SLUGS,
    ...INV_MUST_RETIRED_SLUGS,
    ...INV_SLOT_RETIRED_SLUGS,
    ...INV_SECTION_RETIRED_SLUGS,
    ...US_SLOT_RETIRED_SLUGS,
    ...BIZ_SLOT_RETIRED_SLUGS,
    ...FIN_MUST_RETIRED_SLUGS,
    ...WORLD_SLOT_RETIRED_SLUGS,
    ...PICKS_RETIRED_SLUGS,
    ...BIZ_PICKS_RETIRED_SLUGS,
    ...READER_LEAD_RETIRED_SLUGS,
    ...READER_SECOND_RETIRED_SLUGS,
    ...READER_FOURTH_RETIRED_SLUGS,
    ...POL_FEATURE_RETIRED_SLUGS,
    ...RECENT_TOP_RETIRED_SLUGS,
    ...BIZ_LEAD_RETIRED_SLUGS,
  ];

  const HOME_HELD = new Set([
    INV_SECTION_SLUG,
    ...INV_SECTION_RETIRED_SLUGS,
    POL_FEATURE_SLUG,
    ...POL_FEATURE_RETIRED_SLUGS,
    US_LEAD_SLUG,
    FIN_SLOT_SLUG,
    ...FIN_SLOT_RETIRED_SLUGS,
    US_RETIRED_SLUG,
    US_SLOT_SLUG,
    BIZ_SLOT_SLUG,
    FIN_MUST_SLUG,
    POL_SLOT_SLUG,
    POL_TOP_SLUG,
    POL_LEFT_SLUG,
    TECH_SLOT_SLUG,
    TECH_MUST_READ_SLUG,
    INV_LEAD_SLUG,
    INV_MUST_SLUG,
    ...FIN_MUST_RETIRED_SLUGS,
    ...INV_LEAD_RETIRED_SLUGS,
    ...INV_MUST_RETIRED_SLUGS,
    ...POL_TOP_RETIRED_SLUGS,
    ...POL_LEFT_RETIRED_SLUGS,
    ...TECH_SLOT_RETIRED_SLUGS,
    ...TECH_MUST_READ_RETIRED_SLUGS,
    ...POL_SLOT_RETIRED_SLUGS,
    ...US_SLOT_RETIRED_SLUGS,
    ...BIZ_SLOT_RETIRED_SLUGS,
    ...INV_SLOT_RETIRED_SLUGS,
    WORLD_SLOT_SLUG,
    ...WORLD_SLOT_RETIRED_SLUGS,
    PICKS_SLUG,
    ...PICKS_RETIRED_SLUGS,
    BIZ_PICKS_SLUG,
    ...BIZ_PICKS_RETIRED_SLUGS,
    READER_LEAD_SLUG,
    ...READER_LEAD_RETIRED_SLUGS,
    READER_SECOND_SLUG,
    ...READER_SECOND_RETIRED_SLUGS,
    READER_FOURTH_SLUG,
    ...READER_FOURTH_RETIRED_SLUGS,
    PICKS_MID_SLUG,
    RECENT_TOP_SLUG,
    BIZ_LEAD_SLUG,
    ...BIZ_LEAD_RETIRED_SLUGS,
  ]);

  // ------------------------------------------------------------------
  // 1) Reserve posts for dedicated category sections FIRST.
  //    Skip Julio + OpenAI so their Trending positions stay unchanged.
  // ------------------------------------------------------------------
  // The pinned politics stories already have their own prominent slots in the
  // Trending grid, so the Politics section lists the stories that follow them.
  const politicsPosts = getPostsByCategory('politics', [])
    .filter(
      (p) =>
        !PINNED.has(p.slug) &&
        p.slug !== POL_FEATURE_SLUG &&
        p.slug !== POL_SLOT_SLUG &&
        !POL_SLOT_RETIRED_SLUGS.includes(p.slug) &&
        p.slug !== POL_TOP_SLUG &&
        !POL_TOP_RETIRED_SLUGS.includes(p.slug) &&
        p.slug !== POL_LEFT_SLUG
    )
    .slice(0, 3);

  const technologyPosts = getPostsByCategory('technology', [])
    .filter((p) => !PINNED.has(p.slug))
    .slice(0, 3);

  // The pinned investigation already has its own prominent slot, so the
  // Investigation section below lists the stories that follow it.
  const investigationPosts = getPostsByCategory('investigation', [])
    .filter(
      (p) =>
        !PINNED.has(p.slug) &&
        !INV_LEAD_RETIRED_SLUGS.includes(p.slug) &&
        p.slug !== INV_SLOT_SLUG &&
        p.slug !== INV_LEAD_SLUG &&
        p.slug !== INV_MUST_SLUG &&
        p.slug !== INV_SECTION_SLUG &&
        !INV_SECTION_RETIRED_SLUGS.includes(p.slug)
    )
    .slice(0, invSection ? 3 : 4);
  if (invSection) investigationPosts.push(invSection);

  // Newest finance stories by date; the retired mortgage story is skipped here
  // (homepage only), so the latest story leads the Finance section.
  let financePosts = getPostsByCategory('finance', [])
    .filter((p) => !PINNED.has(p.slug) && !FIN_SLOT_RETIRED_SLUGS.includes(p.slug))
    .slice(0, 2);

  // The retired Spain story is skipped here (homepage only), so the latest
  // world story leads the World strip.
  const worldPosts = getPostsByCategory('world', [])
    .filter(
      (p) =>
        !PINNED.has(p.slug) &&
        !WORLD_SLOT_RETIRED_SLUGS.includes(p.slug) &&
        p.slug !== READER_FOURTH_SLUG &&
        !READER_FOURTH_RETIRED_SLUGS.includes(p.slug)
    )
    .slice(0, 5);

  // Newest health stories: they get their own dedicated section after the
  // World strip, so they are reserved here and never repeated in the mixed
  // sections above (Trending, Must Read, Most Viewed, sidebar).
  const HEALTH_LIMIT = 5;
  const healthPosts = getPostsByCategory('health', []).slice(0, HEALTH_LIMIT);
  // Older health stories stay on the Health category and author pages only, so
  // publishing new ones never pushes them into (and reshuffles) the sections above.
  const olderHealthPosts = getPostsByCategory('health', []).slice(HEALTH_LIMIT);

  const reserved = new Set(
    [
      ...politicsPosts,
      ...technologyPosts,
      ...investigationPosts,
      ...financePosts,
      ...worldPosts,
      ...healthPosts,
      ...olderHealthPosts,
    ].map((p) => p.slug)
  );

  // If finance is short, top up from underrepresented categories (not pinned/reserved).
  if (financePosts.length < 2) {
    const need = 2 - financePosts.length;
    const fillers = getAllPosts()
      .filter(
        (p) =>
          !reserved.has(p.slug) &&
          !PINNED.has(p.slug) &&
          !HOME_HELD.has(p.slug) &&
          UNDERREPRESENTED.includes(p.category)
      )
      .slice(0, need);
    financePosts = [...financePosts, ...fillers];
    fillers.forEach((p) => reserved.add(p.slug));
  }

  // ------------------------------------------------------------------
  // 2) Mixed sections — never touch reserved or pinned slugs.
  // ------------------------------------------------------------------
  const used = new Set([...reserved, ...PINNED, ...HOME_HELD]);

  const take = (posts) => {
    (posts || []).forEach((p) => {
      if (p?.slug) used.add(p.slug);
    });
    return posts;
  };

  // Trending: the latest politics image card (rightC) + the latest technology story (rightBelow) pinned,
  // plus the latest investigation (center lead), the pinned investigation
  // (centerB), the pinned politics story (leftC), the latest politics story
  // (rightB) and the newest politics story (leftB). The rest of the grid fills
  // by date as before.
  const trendingExclude = Array.from(new Set([...reserved, ...HOME_HELD]));
  take(
    getAllPosts()
      .filter(
        (p) =>
          !used.has(p.slug) &&
          p.slug !== RIGHT_C_SLUG &&
          p.slug !== RIGHT_BELOW_SLUG &&
          p.slug !== INV_SLOT_SLUG
      )
      .slice(
        0,
        (invSlot ? 5 : 6) -
          (polSlot ? 1 : 0) -
          (polTop ? 1 : 0) -
          (polLeft ? 1 : 0) -
          (invLead ? 1 : 0) -
          (bizLead ? 1 : 0)
      )
      .concat(invSlot ? [invSlot] : [])
      .concat(
        getAllPosts().filter(
          (p) => p.slug === RIGHT_C_SLUG || p.slug === RIGHT_BELOW_SLUG
        )
      )
  );

  // Must Read: the U.S. lead story, the pinned U.S., technology, business and
  // investigation slot stories, plus the next posts by date (7 slots in total,
  // as before).
  const mustReadExclude = Array.from(used).filter(
    (s) =>
      s !== US_LEAD_SLUG &&
      s !== US_SLOT_SLUG &&
      s !== BIZ_SLOT_SLUG &&
      s !== FIN_MUST_SLUG &&
      s !== TECH_MUST_READ_SLUG &&
      s !== INV_MUST_SLUG
  );
  take(
    getAllPosts()
      .filter((p) => !used.has(p.slug))
      .slice(
        0,
        7 -
          (usLead ? 1 : 0) -
          (usSlot ? 1 : 0) -
          (bizSlot ? 1 : 0) -
          (finMust ? 1 : 0) -
          (techMustRead ? 1 : 0) -
          (invMust ? 1 : 0)
      )
  );

  // Popular / Most Viewed (Reader guide): the pinned U.S. lead story opens the
  // list, the pinned U.S. story takes the 2nd position, the pinned world story
  // takes the 4th, followed by the usual stories (9 in total, as before).
  const popularExclude = Array.from(used);
  const popularPinned = [readerLead, readerSecond].filter(Boolean);
  const popularRest = take(
    getMostViewedPosts(
      9 - popularPinned.length - (readerFourth ? 1 : 0),
      popularExclude
    )
  );
  const popular = [...popularPinned, ...popularRest];
  // The pinned world story takes the 4th position (0-based index 3) of the list.
  if (readerFourth) {
    popular.splice(Math.min(READER_FOURTH_INDEX, popular.length), 0, readerFourth);
  }

  // Sidebar recent (display-only): the latest technology story leads the list
  // in place of the retired Nvidia story; the other slots keep their stories.
  const recentBase = getRecentPosts(6, null, Array.from(used));
  const recentForSidebar = recentTop
    ? [
        recentTop,
        ...recentBase.filter((p) => !RECENT_TOP_RETIRED_SLUGS.includes(p.slug)),
      ].slice(0, 6)
    : recentBase;

  // Category sections: exclude everything used except their own reserved posts
  const excludeAllBut = (keepSlugs) => {
    const keep = new Set(keepSlugs);
    return Array.from(used).filter((s) => !keep.has(s));
  };

  return (
    <div>
      <section className="border-b border-slate-200 bg-slate-50/70">
        <div className="mx-auto flex max-w-container flex-col gap-4 px-4 py-7 sm:flex-row sm:items-end sm:justify-between sm:py-9">
          <div>
            <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-brand">
              Editor-curated news · politics, investigations &amp; technology
            </p>
            <h1 className="mt-2 font-serif text-4xl font-black tracking-[-0.025em] text-ink sm:text-5xl">
              Stories worth a closer look
            </h1>
          </div>
          <div className="max-w-xl sm:text-right">
            <p className="font-serif text-base leading-7 text-slate-600">
              Well-sourced reporting that slows down the story, explains the
              trade-offs and leaves you with something useful.
            </p>
            <Link
              href="/editorial-standards"
              className="mt-2 inline-flex text-sm font-extrabold text-brand hover:underline"
            >
              How this works →
            </Link>
          </div>
        </div>
      </section>

      <div className="max-w-container mx-auto px-4 py-6 sm:py-10">
        <TrendingGrid
          excludeSlugs={trendingExclude}
          rightCSlug={RIGHT_C_SLUG}
          rightBelowSlug={RIGHT_BELOW_SLUG}
          leftASlug={bizLead ? BIZ_LEAD_SLUG : null}
          centerSlug={invLead ? INV_LEAD_SLUG : null}
          centerBSlug={invSlot ? INV_SLOT_SLUG : null}
          leftBSlug={polLeft ? POL_LEFT_SLUG : null}
          leftCSlug={polSlot ? POL_SLOT_SLUG : null}
          rightBSlug={polTop ? POL_TOP_SLUG : null}
        />
      </div>

      <div className="max-w-container mx-auto px-4 py-4 sm:py-8 grid grid-cols-1 lg:grid-cols-[1fr_320px] gap-10">
        <div className="space-y-10">
          <MustReadWidget
            excludeSlugs={mustReadExclude}
            leadSlug={usLead ? US_LEAD_SLUG : null}
            retiredSlugs={RETIRED_SLUGS}
            pins={[
              ...(invMust ? [{ slug: INV_MUST_SLUG, index: INV_MUST_INDEX }] : []),
              ...(usSlot ? [{ slug: US_SLOT_SLUG, index: US_SLOT_INDEX }] : []),
              ...(techMustRead
                ? [{ slug: TECH_MUST_READ_SLUG, index: TECH_MUST_READ_INDEX }]
                : []),
              ...(bizSlot ? [{ slug: BIZ_SLOT_SLUG, index: BIZ_SLOT_INDEX }] : []),
              ...(finMust ? [{ slug: FIN_MUST_SLUG, index: FIN_MUST_INDEX }] : []),
            ]}
          />
          <MostViewedCarousel
            excludeSlugs={popularExclude}
            leadSlug={picksSlot ? PICKS_SLUG : null}
            pins={[
              ...(picksMid ? [{ slug: PICKS_MID_SLUG, index: PICKS_MID_INDEX }] : []),
              ...(bizPicks ? [{ slug: BIZ_PICKS_SLUG, index: BIZ_PICKS_INDEX }] : []),
            ]}
          />
        </div>
        <aside className="space-y-8 lg:sticky lg:top-4 lg:self-start">
          <StandardsWidget />
          <LastModifiedWidget posts={recentForSidebar} />
        </aside>
      </div>

      <div className="max-w-container mx-auto px-4 py-6 sm:py-8 grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-0 items-start">
        <div className="lg:pr-8">
          <PopularWidget posts={popular} />
        </div>
        <div className="lg:px-8 lg:border-l lg:border-[#808080]/40">
          <CategoryTabWidget
            categorySlug="politics"
            excludeSlugs={excludeAllBut(politicsPosts.map((p) => p.slug))}
            retiredSlugs={RETIRED_SLUGS}
            showComments
          />
        </div>
        <div className="lg:pl-8 lg:border-l lg:border-[#808080]/40">
          <CategoryTabWidget
            categorySlug="technology"
            excludeSlugs={excludeAllBut(technologyPosts.map((p) => p.slug))}
            retiredSlugs={RETIRED_SLUGS}
          />
        </div>
      </div>

      {investigationPosts.length > 0 && (
        <div className="max-w-container mx-auto px-4 pt-6 pb-4 sm:pt-8 sm:pb-5">
          <CategorySection
            categorySlug="investigation"
            limit={4}
            excludeSlugs={excludeAllBut(investigationPosts.map((p) => p.slug))}
            pins={invSection ? [{ slug: INV_SECTION_SLUG, index: INV_SECTION_INDEX }] : []}
          />
        </div>
      )}

      <ThemedFeature label="Finance" posts={financePosts} />

      <div className="max-w-container mx-auto px-4 pt-5 pb-4 sm:pt-6 sm:pb-5">
        <OpinionStrip
          categorySlug="world"
          limit={5}
          excludeSlugs={excludeAllBut(worldPosts.map((p) => p.slug))}
        />
      </div>

      <HealthSection
        categorySlug="health"
        limit={HEALTH_LIMIT}
        excludeSlugs={excludeAllBut(healthPosts.map((p) => p.slug))}
      />

      {NEWSLETTER_ENABLED && (
        <div className="max-w-container mx-auto -mb-10 px-4 pt-4 sm:-mb-8">
          <Newsletter variant="inline" />
        </div>
      )}
    </div>
  );
}
