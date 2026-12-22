import { useState } from "react";
import { Alert } from "./components/ui/Alert";
import { Button, type ButtonSize, type ButtonVariant } from "./components/ui/Button";
import { Card } from "./components/ui/Card";
import { Checkbox } from "./components/ui/Checkbox";
import { Input } from "./components/ui/Input";
import { Select } from "./components/ui/Select";
import { Tab, TabList, TabPanel, Tabs } from "./components/ui/Tabs";
import { Textarea } from "./components/ui/Textarea";

type Section = { id: string; title: string; description: string };
const SECTIONS = [
  { id: "buttons", title: "Buttons", description: "Every variant and size" },
  { id: "alerts", title: "Alerts", description: "Four message types" },
  { id: "forms", title: "Forms", description: "Labelled fields" },
  { id: "more", title: "Card and tabs", description: "Polymorphic and compound" },
] as const satisfies readonly Section[];

const VARIANTS: ButtonVariant[] = ["primary", "secondary", "outline", "ghost", "danger"];
const SIZES: ButtonSize[] = ["sm", "md", "lg"];
type District = { id: number; name: string };
const districts: District[] = [{ id: 1, name: "Gasabo" }, { id: 2, name: "Kicukiro" }, { id: 3, name: "Nyarugenge" }];

function Heading({ id }: { id: (typeof SECTIONS)[number]["id"] }) {
  const s = SECTIONS.find((x) => x.id === id);
  return <h2 id={id} className="text-xl font-semibold">{s?.title}<span className="block text-sm font-normal text-slate-500">{s?.description}</span></h2>;
}

export default function App() {
  const [district, setDistrict] = useState<District | null>(null);
  return (
    <div className="mx-auto max-w-4xl gap-8 p-6 text-slate-900 md:flex">
      <nav className="mb-6 shrink-0 md:w-40">
        {SECTIONS.map((s) => <a key={s.id} href={`#${s.id}`} className="block py-1 hover:underline">{s.title}</a>)}
      </nav>
      <main className="flex-1 space-y-4">
        <Heading id="buttons" />
        {SIZES.map((size) => (
          <div key={size} className="flex flex-wrap gap-2">
            {VARIANTS.map((v) => <Button key={v} variant={v} size={size}>{v} {size}</Button>)}
          </div>
        ))}
        <Button loading fullWidth>Saving</Button>
        <Heading id="alerts" />
        <Alert type="info">Information</Alert>
        <Alert type="success">Saved</Alert>
        <Alert type="warning">Check your input</Alert>
        <Alert type="error" onRetry={() => location.reload()}>Could not load</Alert>
        <Heading id="forms" />
        <Input label="Email" type="email" hint="We will not share it" />
        <Input label="Name" error="Name is required" />
        <Textarea label="Message" />
        <Checkbox label="I agree" />
        <Select label="District" options={districts} value={district} onChange={setDistrict} getLabel={(d) => d.name} getKey={(d) => d.id} />
        <Heading id="more" />
        <Card as="a" href="#buttons">This card is a link</Card>
        <Tabs defaultValue="one">
          <TabList label="Example"><Tab value="one">First</Tab><Tab value="two">Second</Tab></TabList>
          <TabPanel value="one">First panel</TabPanel>
          <TabPanel value="two">Second panel</TabPanel>
        </Tabs>
      </main>
    </div>
  );
}
