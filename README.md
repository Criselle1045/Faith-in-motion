# Faith in Motion — first functioning MVP

A responsive, installable web app built on one shared web codebase that can also be packaged for iOS and Android with Capacitor.

## What's working in this MVP
- Home dashboard with a daily Scripture and faith focus
- Faith section with a short devotional and reflection
- Prayer journal with entries saved on the device
- Workout library with filters by goal and level
- Guided workout session with set completion tracking
- Programs overview
- Progress page with completed workouts and streak
- Profile/preferences stored locally
- Responsive mobile layout and PWA install support

## Run the website locally
Requires Node.js 20+.

```bash
npm install
npm run dev
```

Open the local address Vite prints.

## Build the web version
```bash
npm run build
```
The deployable website is generated in `dist/`. Deploy that folder to a static host such as Netlify, Vercel, or your preferred hosting provider.

## Package for iOS and Android
You need a Mac with Xcode for iOS builds, and Android Studio for Android builds. Store developer accounts are also required for publication.

```bash
npm install
npx cap add ios
npx cap add android
npm run mobile:sync
npm run mobile:ios
# or
npm run mobile:android
```

Then use Xcode / Android Studio to configure signing, icons, splash screens, permissions, privacy disclosures, and store metadata. Test on real devices before submission.

## Important product notes
- This is an MVP prototype, not yet published in either app store.
- Journal and progress data are stored locally on the device/browser. There is no account system, cloud sync, coach dashboard, payments, or backend yet.
- The sample workout content is general educational content, not individualized medical advice. Users should choose safe variations and seek qualified medical guidance where appropriate.
- Scripture excerpts in this starter use short references and paraphrased devotional content. Select a Bible translation and secure any required permissions before adding substantial quoted text.
- Before launch, add a privacy policy, terms, accessibility testing, data export/deletion, secure authentication if accounts are introduced, and appropriate safety screening.

## Suggested next build milestone
Add user accounts and secure cloud sync, then build the trainer content-management area so you can create and publish original programs without editing code.
