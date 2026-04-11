# Global_Tea — TODO

## 🔥 High Priority
- [ ] Wire up `/api/events` backend route to the live NewsAPI
- [ ] Implement JWT auth in `secure-backend` and `SecureDashboard`
- [ ] Connect Hugging Face sentiment to live event stream
- [ ] Add country-click modal on the 3D Globe
- [ ] Make the filter chips on Events Feed actually filter the list

## 🧠 Intelligence Features
- [ ] GDELT event ingestion pipeline
- [ ] ACLED conflict data integration
- [ ] India MEA RSS feed parser
- [ ] CII (Country Instability Index) calculation engine
- [ ] Bilateral relations scoring algorithm

## 🎨 UI/UX
- [ ] Mobile responsive sidebar (hamburger menu)
- [ ] Dark/light theme toggle
- [ ] Event card export to PDF
- [ ] Shareable event deep-links
- [ ] Keyboard shortcuts (⌘K search, arrow key navigation)

## ⚡ Performance
- [ ] Virtual scroll for Events Feed (react-window)
- [ ] Service worker + offline caching
- [ ] Image lazy-loading on country flags
- [ ] Bundle size audit — split d3-geo out separately

## 🔒 Security
- [ ] Add CSP headers via Helmet
- [ ] API key rotation mechanism
- [ ] Input sanitization on search bar
- [ ] Rate limiting on all public endpoints
