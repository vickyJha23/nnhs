# New National High School — Website

Official website for **New National High School, Ramchandra Nagar, Ganesh Nagar, Boisar (W), Palghar 401501**.

Built with **React 19 + Vite + Tailwind CSS v4 + React Router**. Icons from lucide-react. Fonts are self-hosted (Playfair Display + Manrope). There is no Framer Motion or other heavy dependency: animations use CSS and one shared IntersectionObserver.

---

## Quick start

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production build → dist/
npm run preview    # serve the production build locally
```

Requires Node 20+.

---

## Photos

**Hero (top of the home page):** four academic, high-resolution (2560px) free-licence Pexels photos: a digital computer lab, a STEM lab, a library and students with a globe, in `public/images/hero/`. They are used because the school's own images are video frames that aren't sharp enough at full-screen size. They are **not photos of NNHS**. Replace them with professional NNHS photos when available: 2560px or wider, with the subject on the right so the headline stays clear. Edit `heroSlides` in `src/data/media.js`.

**Maa Saraswati:** the painting is *"Saraswati on Hamsa"* (1895). It is in the **public domain** (from Wikimedia Commons) and is stored at `public/images/saraswati*.webp`.

It appears **only on the About page**, in a calm, formal **Saraswati Vandana** section: the painting in a gold arch frame, the invocation, the Sanskrit shloka and its English meaning. That section has no sound and no animation beyond a gentle fade-in. The website plays no audio anywhere.

**Everywhere else:**

Almost every photo on the site is the school's own:
- one photo uploaded by the school to its **Google Maps** listing (Vegetable Day, Jan 2023)
- frames from the school's official **YouTube channel**: annual day, Independence Day, science exhibition, sports day, picnic, celebrations and classrooms

The photos are in `public/images/school/`. Reel thumbnails are in `public/images/reels/`.

The **Library** card still uses one licensed stock photo (`public/images/photos/library.webp`). Replace it with a real photo of the school library.

Most images are frames from 1280×720 videos. For a sharper look, replace them over time with original high-resolution photos (see `src/data/media.js`).

## Admissions Open pop-ups

| What | When | Where to change it |
|---|---|---|
| **"Admissions Open 2026–27" poster** | appears **15 seconds after every page load** (open or refresh); an "Admissions 2026–27" side tab (desktop) and a button in the mobile menu reopen it anytime. It is a professionally laid-out portrait poster (`PosterArt` in `src/components/enquiry/AdmissionPoster.jsx`) with the action buttons below it | `POSTER_AFTER_SECONDS` in `src/components/enquiry/EnquiryContext.jsx` |
| **Quick enquiry form** | opens from every "Enquire Now" button, the mobile "Admission" button, and the poster's "Enquire" button | — |

- The academic year comes from `school.academicYear`, and the poster appears only while `school.admissionsOpen` is `true`. Both are in `src/data/schoolData.js`.
- A shareable 1800×2520px PNG of the poster is at `public/admissions-open-2026-27.png` (the Download button). Re-render it if you change the year or contact details.

## Student Zone

`/student-zone` greets students by time of day ("Good morning, student! 👋"). It has a sticky section bar and these sections:
1. **Question Papers**: SSC papers by year. Phones show compact rows with PDF and View buttons.
2. **Study Resources**: official links, checked live (Maharashtra Board, e-Balbharati, DIKSHA, NCERT, SWAYAM, the school's YouTube channel)
3. **Exam Preparation**: subject tips, an exam-day checklist and a weekly planner
4. **Focus Tools**:
   - a Pomodoro focus timer (25/5/15 minutes, progress ring, an on-screen "Time's up" message with no sound)
   - a Word of the Day
   - Today's Goals: a checklist saved on the device, with confetti when everything is done
5. **Play Zone** (Classes 5–10):
   - thought of the day
   - a 5-question quiz
   - a **60-second Math Sprint**, with the best score saved on the device
   - flip-card facts
   - Red Day polaroids from the school's Facebook page
6. **Kids Zone** (Nursery–Class 4):
   - **Memory Match**: flip cards to find pairs
   - **Count & Learn**: count the pictures and pick the number
   - **ABC Cards**: A–Z, each with a word and picture
   - **Drawing Board**: draw with colours and brush sizes, then save the picture
   - a "good habit of the day"
   - The games run in the browser and collect no personal information.
7. **Help**: a strip to call or WhatsApp the school

Phones also get a **Students** button in the bottom bar, and the section tab bar scrolls to keep the current section visible.

Edit the content in `src/data/studentZoneData.js`, `src/data/funZoneData.js`, `src/data/wordsData.js` and `src/components/sections/KidsZone.jsx`.

### SSC previous year papers

`/student-zone` offers nine English-medium subjects × five years (March 2022–2026), with **PDF** and **View** links. The links point to publicly hosted copies of the papers; the Maharashtra Board does not publish past papers online. All links were checked live in November 2026.

- The data lives in `src/data/sscPapersData.js`.
- To host the PDFs yourself, put them in `public/papers/` and change the `pdf` values.
- **Check before launch:** the March 2026 Marathi file is the 1st-language paper. English-medium students sit Marathi as a 2nd or 3rd language, so replace it when the correct paper is available.

## Verified school facts (sources)

| Fact | Source |
|---|---|
| Phone 077568 18268; address; opens 7 AM; plus code RQ85+JX; wheelchair-accessible entrance, seating, toilet and parking; Marathi name "न्यू नॅशनल माध्यमिक शाळा" | Google Maps listing |
| **UDISE 27361115625**; established 2009; English medium; Class 1–10 plus pre-primary; co-educational; head teacher "Sham Sundar Yadav"; 243 students; 9 teachers (all professionally qualified); library of 389 books; playground | UDISE+ record (via schools.org.in) |
| Email exploreshyam@gmail.com | school directory; matches the masked email in the UDISE record |

**SSC index number:** not found publicly. Add it to `school.sscIndexNumber` in `src/data/schoolData.js`.

## How the forms work (WhatsApp)

Every form on the site (the **Admission Enquiry** form and the **Contact** form) works like this:

1. The visitor fills in the form. Fields are validated, and errors are announced to screen readers.
2. On submit, the details are formatted into a **complete WhatsApp message**:
   ```
   *New Admission Enquiry*
   New National High School
   ------------------------------
   *Parent Name:* …
   *Student Name:* …
   *Class Applying For:* …
   …
   _Sent from the school website · 22 Nov 2026, 8:28 pm_
   ```
3. WhatsApp opens: the app on a phone, WhatsApp Web on a computer. The message is addressed to the school's number, and the parent only taps **Send**.
4. The site shows a success screen with an "Open WhatsApp again" button, in case the browser blocked the new tab.

The WhatsApp number is set in **one place**: `school.contact.whatsapp` in `src/data/schoolData.js`.

**Adding a database later:** every form goes through `src/services/enquiryService.js`. Set `VITE_ENQUIRY_API_URL` in `.env` (see `.env.example`), or replace `saveToBackend()` with a Firebase or Supabase insert. Enquiries will then also be stored. You don't need to change any components.

---

## ⚠️ Replace before launch

Search the project for `[` to find every placeholder. The site automatically hides links (email, social icons and so on) while their value is still a placeholder.

| What | Where | Status |
|---|---|---|
| **Phone number** | `src/data/schoolData.js` → `contact.phoneDisplay`, `phoneDial` | Pre-filled with **077568 18268** from a public business directory. **Confirm.** |
| **WhatsApp number** | `schoolData.js` → `contact.whatsapp` | Same number. **Confirm.** All form messages go here. |
| **Email** | `schoolData.js` → `contact.email` | `[ADD SCHOOL EMAIL]` |
| **Address** | `schoolData.js` → `address` | From a school directory. **Confirm.** |
| **Google Maps location** | `schoolData.js` → `geo.lat`, `geo.lng`, `googleMapsUrl` | Coordinates from a school directory. **Confirm the pin.** |
| **Principal name, photo, message** | `schoolData.js` → `principal`, and message text in `src/components/sections/PrincipalMessage.jsx` | Placeholder name. The message is an **editable draft**. Replace it with the principal's own words. |
| **Affiliation / board** | `schoolData.js` → `affiliation`, `affiliationNumber` | "Maharashtra State Board" from a directory listing. **Confirm**, and add the UDISE/affiliation number. |
| **Medium, classes, school type** | `schoolData.js` → `medium`, `classes`, `schoolType` | English Medium · Nursery to Class 10 · Co-ed (from a directory). **Confirm.** |
| **Admissions open?** | `schoolData.js` → `admissionsOpen`, `academicYear` | `false`. Set to `true` only when confirmed. The site then says "Admissions Open". |
| **Office hours** | `schoolData.js` → `contact.officeHours` | Placeholder |
| **School statistics** | `schoolData.js` → `stats` | Empty, so nothing is shown. Add only verified numbers. |
| **Social media links** | `schoolData.js` → `social` | Instagram `@nnhs_boisar` and the YouTube channel "New National High School Boisar" were found online. **Confirm they're official.** Facebook: placeholder (hidden). |
| **Featured video** | `schoolData.js` → `featuredVideoId` | `c5rMW0_AD7Q` (a "New national high school" YouTube video). **Confirm**, or set `''` to hide. |
| **Prospectus PDF** | `schoolData.js` → `prospectusUrl` | Empty, so the button is hidden |
| **Photos** | `src/data/media.js`, `facilitiesData.js`, `studentLifeData.js`, `galleryData.js`, `eventsData.js` | See "Adding photos" below |
| **Facilities list** | `src/data/facilitiesData.js` | Set `enabled: false` for anything the school doesn't have |
| **Curriculum subjects** | `src/data/academicsData.js` | `[CONFIRM SUBJECTS]` placeholders |
| **Board results** | `academicsData.js` → `results` | Empty. Add only verified results. |
| **Admission process, documents, FAQs** | `src/data/admissionsData.js` | Suggested defaults. **Confirm.** |
| **News & events** | `src/data/eventsData.js` | Placeholder cards |
| **Testimonials** | `src/data/testimonialsData.js` | Placeholders. Use only genuine quotes, with permission. |
| **Vision / mission** | `src/pages/About.jsx` → `pillars` | Editable drafts |
| **Live domain** | `public/robots.txt`, `public/sitemap.xml` | Replace `https://www.example.com` |
| **Structured data** | `index.html` (`application/ld+json`) | Keep the phone, address and social links in sync with `schoolData.js` |

---

## Adding photos

Each photo slot currently shows a branded placeholder that names the photo it needs, for example "Photo: Library".

1. Export the photo as **.webp**, about 1600–2000 px on the long side. Use [squoosh.app](https://squoosh.app) (free) for this.
2. Put it in `public/images/`, for example `public/images/library.webp`.
3. Set its `src` in the matching data file:
   ```js
   image: { src: '/images/library.webp', alt: 'Students reading in the school library', label: 'Photo: Library' }
   ```
4. Write a meaningful `alt`. Screen readers read it aloud, and Google Images uses it.

**Hero photo:** set `media.hero.src` in `src/data/media.js`. The homepage then switches from the crest layout to a full-width photo layout.

**Gallery:** add entries to `src/data/galleryData.js` with the photo's real `w` and `h` (its pixel size). This keeps every photo in its true proportions, so nothing is stretched or awkwardly cropped.

---

## Project structure

```
src/
  components/
    layout/     Navbar (+top bar), Footer, Layout, FloatingActions (mobile bar, WhatsApp, back-to-top, progress)
    sections/   Hero, TrustBar, AboutIntro, PrincipalMessage, WhyChoose, AcademicsPreview,
                FacilitiesPreview, StudentLifePreview, VideoFeature, NewsSection, Testimonials,
                AdmissionCTA, LocationSection (+ lazy MapEmbed)
    cards/      FacilityCard, NewsCard, TestimonialCard
    gallery/    GalleryGrid (masonry + filters), Lightbox (keyboard + swipe)
    forms/      AdmissionForm, ContactForm, FormField, FormSuccess, useEnquiryForm
    ui/         Button (CTAButton), SectionHeading, SmartImage, PageHero, Logo/Crest, TileBar,
                SocialLinks, BrandIcons, icons
  pages/        Home, About, Academics, Facilities, StudentLife, Admissions, Gallery, News,
                Contact, Legal (privacy/terms), NotFound
  data/         schoolData, media, navigationData, homeData, academicsData, facilitiesData,
                studentLifeData, galleryData, eventsData, testimonialsData, admissionsData
  services/     enquiryService (forms → WhatsApp [+ API]), contentService (news/gallery/testimonials)
  hooks/        useReveal, useScroll, useSeo, useCountUp
  utils/        whatsapp, content (placeholder detection, tel/mail/maps links)
  styles/       index.css (design tokens + base styles)
  assets/brand/ crest (WebP, extracted from the supplied PDF without changes)
```

**Content is separate from components.** Day-to-day updates (news, photos, contact details) only touch files in `src/data/`. To move content to Firebase, Supabase or a CMS later, change the functions in `src/services/contentService.js` and keep the same return shape.

---

## Design system

The palette is a formal navy and gold. The gold and crimson come from the school crest (`src/styles/index.css` → `@theme`):

| Token | Hex | From the crest |
|---|---|---|
| `ink` | `#0b1f3a` | deep navy, the formal primary colour |
| `bronze` / `bronze-light` / `bronze-deep` | `#c29437` / `#e6c36f` / `#85631a` | crest gold frame (`bronze-deep` meets AA contrast as text) |
| `crimson` | `#a51f2b` | crest "N" tile, the primary action colour |
| `saffron` / `sun` | `#f0901f` / `#f5dc1f` | crest tiles, used only as accents |
| `ivory` / `sand` | `#ffffff` / `#f3f6fb` | page backgrounds |

The four-tile **TileBar** (crimson, sun, saffron, ivory) is the site's signature divider.
Typography: **Playfair Display** for headings, chosen to echo the serif "NNHS" letters on the crest. **Manrope** for body text.

The crest is used exactly as supplied: no recolouring, cropping of the shield, or change of proportions. Note that the crest artwork reads "THE FUTURE BEGINES HERE". The website text uses the correct spelling "The Future Begins Here", but the logo image itself is unchanged. You may want to ask the designer for a corrected file.

---

## Deployment

The site is a static single-page app. Both configs below are already included.

### Vercel
1. Push the project to GitHub.
2. On vercel.com, choose **Add New → Project**, then import the repo.
3. The framework is auto-detected as Vite. The build command is `npm run build` and the output directory is `dist`.
4. Deploy. `vercel.json` handles SPA routing and long-term asset caching.

### Netlify
1. On netlify.com, choose **Add new site → Import from Git**.
2. Build settings are read from `netlify.toml` (build command `npm run build`, publish directory `dist`, SPA redirect).
3. Deploy.

**After the first deploy:** connect the custom domain, update `robots.txt` and `sitemap.xml` with it, and submit the sitemap in Google Search Console. Also claim or update the school's **Google Business Profile** with the same name, address and phone number. That matters more for "school near Boisar" searches than anything else.

---

## Accessibility & performance notes

- There's a skip link, semantic landmarks, one `h1` per page, labelled form fields with announced errors, visible focus states, a focus-trapped mobile menu and lightbox, and support for `prefers-reduced-motion`.
- Every page except Home is code-split, and the lightbox loads only when opened. Google Maps and YouTube load **only when the visitor taps them**, which saves about 1 MB on first load.
- The app JavaScript is about 21 KB gzipped, plus React and the router.
