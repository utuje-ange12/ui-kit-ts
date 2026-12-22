// Not rendered. Each line below MUST be a type error, or the build fails.
import { Alert } from "./components/ui/Alert";
import { Button } from "./components/ui/Button";
import { Card } from "./components/ui/Card";
import { Input } from "./components/ui/Input";
import { Select } from "./components/ui/Select";
import { Tab } from "./components/ui/Tabs";

export const typeTests = (
  <>
    {/* @ts-expect-error: invalid variant */}
    <Button variant="succes">x</Button>
    {/* @ts-expect-error: invalid size */}
    <Button size="xl">x</Button>
    {/* @ts-expect-error: onRetry only allowed on error alerts */}
    <Alert type="info" onRetry={() => {}}>x</Alert>
    {/* @ts-expect-error: Input requires a label */}
    <Input name="email" />
    {/* @ts-expect-error: href not valid on section */}
    <Card as="section" href="/x">x</Card>
    {/* @ts-expect-error: Tab requires a value */}
    <Tab>x</Tab>
    {/* @ts-expect-error: Select requires getKey */}
    <Select label="n" options={[1]} value={null} onChange={() => {}} getLabel={String} />
  </>
);
