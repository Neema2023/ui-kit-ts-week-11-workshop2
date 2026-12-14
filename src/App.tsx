import { useState } from "react";
import { Alert } from "./components/ui/Alert";
import { Badge } from "./components/ui/Badge";
import { Button, type ButtonSize, type ButtonVariant } from "./components/ui/Button";
import { Card } from "./components/ui/Card";
import { Checkbox } from "./components/ui/Checkbox";
import { Input } from "./components/ui/Input";
import { List } from "./components/ui/List";
import { Select } from "./components/ui/Select";
import { Spinner } from "./components/ui/Spinner";
import { Tab, TabList, TabPanel, Tabs } from "./components/ui/Tabs";
import { Textarea } from "./components/ui/Textarea";

type Section = { id: string; title: string; description: string };
const SECTIONS = [
  { id: "buttons", title: "Buttons", description: "Every variant and size." },
  { id: "feedback", title: "Feedback", description: "Alerts, badges and spinner." },
  { id: "forms", title: "Forms", description: "Labelled fields and a generic select." },
  { id: "layout", title: "Cards, tabs and list", description: "Polymorphic, compound and generic components." },
] as const satisfies readonly Section[];

const VARIANTS: ButtonVariant[] = ["primary", "secondary", "outline", "ghost", "danger"];
const SIZES: ButtonSize[] = ["sm", "md", "lg"];
type District = { id: number; name: string };
const districts: District[] = [{ id: 1, name: "Gasabo" }, { id: 2, name: "Kicukiro" }, { id: 3, name: "Nyarugenge" }];

function Demo({ id }: { id: (typeof SECTIONS)[number]["id"] }) {
  const [district, setDistrict] = useState<District | null>(null);
  const [showTip, setShowTip] = useState(true);
  const [retries, setRetries] = useState(0);
  switch (id) {
    case "buttons":
      return (
        <div className="space-y-3">
          {SIZES.map((size) => (
            <div key={size} className="flex flex-wrap gap-2">
              {VARIANTS.map((v) => <Button key={v} variant={v} size={size}>{v} {size}</Button>)}
            </div>
          ))}
          <Button loading>Saving</Button>
        </div>
      );
    case "feedback":
      return (
        <div className="space-y-3">
          {showTip
            ? <Alert type="info" onClose={() => setShowTip(false)}>Dismiss me with the button.</Alert>
            : <Button variant="ghost" onClick={() => setShowTip(true)}>Show the tip again</Button>}
          <Alert type="success">Profile saved.</Alert>
          <Alert type="warning">Your session ends soon.</Alert>
          <Alert type="error" title="Upload failed" onRetry={() => setRetries((n) => n + 1)}>Check your connection. Retries: {retries}</Alert>
          <div className="flex gap-2">
            <Badge>neutral</Badge><Badge variant="success">success</Badge><Badge variant="warning">warning</Badge><Badge variant="danger">danger</Badge><Spinner />
          </div>
        </div>
      );
    case "forms":
      return (
        <div className="max-w-sm space-y-3">
          <Input label="Email" type="email" hint="We never share it." />
          <Input label="Password" type="password" error="Use at least 8 characters." />
          <Textarea label="Message" />
          <Checkbox label="I accept the terms" />
          <Select label="District" options={districts} value={district} onChange={setDistrict} getLabel={(d) => d.name} getKey={(d) => d.id} />
        </div>
      );
    case "layout":
      return (
        <div className="space-y-4">
          <Card as="a" href="#buttons">A card rendered as a link</Card>
          <Tabs defaultValue="one">
            <TabList label="Example tabs"><Tab value="one">Overview</Tab><Tab value="two">Districts</Tab></TabList>
            <TabPanel value="one">Use the arrow keys to switch tabs.</TabPanel>
            <TabPanel value="two"><List items={districts} getKey={(d) => d.id} renderItem={(d) => d.name} /></TabPanel>
          </Tabs>
        </div>
      );
  }
}

export default function App() {
  return (
    <div className="min-h-screen">
      <header className="bg-brand-900 px-6 py-10 text-white">
        <div className="mx-auto max-w-5xl">
          <h1 className="text-3xl font-bold tracking-tight">UI Kit TS</h1>
          <p className="mt-2 max-w-xl text-teal-100">Typed React components. Wrong props fail at build time, not in front of users.</p>
        </div>
      </header>
      <div className="mx-auto flex max-w-5xl flex-col gap-8 p-6 md:flex-row">
        <nav aria-label="Components" className="flex flex-wrap gap-1 md:sticky md:top-6 md:w-48 md:flex-col md:self-start">
          {SECTIONS.map((s) => <a key={s.id} href={`#${s.id}`} className="rounded-lg px-3 py-2 text-brand-700 hover:bg-teal-50 focus-visible:ring-2">{s.title}</a>)}
        </nav>
        <main className="min-w-0 flex-1 space-y-12">
          {SECTIONS.map((s) => (
            <section key={s.id} id={s.id} className="scroll-mt-6">
              <h2 className="text-xl font-semibold">{s.title}</h2>
              <p className="mt-1 mb-4 text-slate-600">{s.description}</p>
              <div className="rounded-xl border border-slate-200 bg-white p-5"><Demo id={s.id} /></div>
            </section>
          ))}
        </main>
      </div>
    </div>
  );
}
