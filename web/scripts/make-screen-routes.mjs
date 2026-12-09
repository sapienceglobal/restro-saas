// Writes route files for screen apps (websites and devices):
//   /<app> → first screen, /<app>/<screen> → screen
import fs from 'node:fs';
import path from 'node:path';

const appDir = path.resolve(import.meta.dirname, '..', 'src', 'app');
for (const a of process.argv.slice(2)) {
  const imp = `import { APP, SCREENS } from "@/apps/${a}/app";`;
  const files = {
    'layout.js': `import { ScreenLayout } from "@/components/app/ScreenApp";\n${imp}\n\nexport const metadata = { title: { default: APP.title, template: \`%s · \${APP.title}\` } };\n\nexport default function Layout({ children }) {\n  return <ScreenLayout app={APP} screens={SCREENS}>{children}</ScreenLayout>;\n}\n`,
    'page.js': `import { screenRoutes } from "@/components/app/ScreenApp";\n${imp}\n\nexport default screenRoutes(APP, SCREENS).Index;\n`,
    '[screen]/page.js': `import { screenRoutes } from "@/components/app/ScreenApp";\n${imp}\n\nconst routes = screenRoutes(APP, SCREENS);\nexport const generateStaticParams = routes.generateStaticParams;\nexport const generateMetadata = routes.generateMetadata;\nexport default routes.Page;\n`,
  };
  for (const [rel, body] of Object.entries(files)) {
    const f = path.join(appDir, a, rel);
    fs.mkdirSync(path.dirname(f), { recursive: true });
    fs.writeFileSync(f, body);
  }
  console.log(`routes: /${a}`);
}
