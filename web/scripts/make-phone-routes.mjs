// Writes the Next.js route files for the phone apps:
//   /<app>                  → redirect to the first screen
//   /<app>/<screen>         → device stage   (route group "(stage)")
//   /<app>/overview         → all screens as mini phones
import fs from 'node:fs';
import path from 'node:path';

const apps = process.argv.slice(2);
const appDir = path.resolve(import.meta.dirname, '..', 'src', 'app');
const imp = (a) => `import { APP, SCREENS } from "@/apps/${a}/app";`;
const files = (a) => ({
  'layout.js': `import { PhoneLayout } from "@/components/phone/PhoneApp";\n${imp(a)}\n\nexport const metadata = { title: { default: APP.title, template: \`%s · \${APP.title}\` } };\n\nexport default function Layout({ children }) {\n  return <PhoneLayout app={APP} screens={SCREENS}>{children}</PhoneLayout>;\n}\n`,
  'page.js': `import { phoneRoutes } from "@/components/phone/PhoneApp";\n${imp(a)}\n\nexport default phoneRoutes(APP, SCREENS).Index;\n`,
  'overview/page.js': `import { phoneRoutes } from "@/components/phone/PhoneApp";\n${imp(a)}\n\nexport const metadata = { title: "All screens" };\nexport default phoneRoutes(APP, SCREENS).Overview;\n`,
  '(stage)/layout.js': `import { PhoneStageLayout } from "@/components/phone/PhoneApp";\n${imp(a)}\n\nexport default function StageLayout({ children }) {\n  return <PhoneStageLayout app={APP} screens={SCREENS}>{children}</PhoneStageLayout>;\n}\n`,
  '(stage)/[screen]/page.js': `import { phoneRoutes } from "@/components/phone/PhoneApp";\n${imp(a)}\n\nconst routes = phoneRoutes(APP, SCREENS);\nexport const generateStaticParams = routes.generateStaticParams;\nexport const generateMetadata = routes.generateMetadata;\nexport default routes.Page;\n`,
});
for (const a of apps) {
  for (const [rel, body] of Object.entries(files(a))) {
    const f = path.join(appDir, a, rel);
    fs.mkdirSync(path.dirname(f), { recursive: true });
    fs.writeFileSync(f, body);
  }
  console.log(`routes: /${a}`);
}
