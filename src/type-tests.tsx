// Not rendered. `npm run build` fails if any line below stops being a type error.
import { Alert } from "./components/ui/Alert";
import { Badge } from "./components/ui/Badge";
import { Button } from "./components/ui/Button";
import { Card } from "./components/ui/Card";
import { Input } from "./components/ui/Input";
import { Checkbox } from "./components/ui/Checkbox";
import { List } from "./components/ui/List";
import { Spinner } from "./components/ui/Spinner";
import { Textarea } from "./components/ui/Textarea";
import { Tab } from "./components/ui/Tabs";
import { Select } from "./components/ui/Select";

// @ts-expect-error: invalid variant
export const t1 = <Button variant="succes">x</Button>;

// @ts-expect-error: onRetry only allowed on error alerts
export const t2 = <Alert type="info" onRetry={() => {}}>x</Alert>;

// @ts-expect-error: Input requires a label
export const t3 = <Input name="email" />;

// @ts-expect-error: href not valid on section
export const t4 = <Card as="section" href="/x">x</Card>;

// @ts-expect-error: invalid badge variant
export const t5 = <Badge variant="blue">x</Badge>;

// @ts-expect-error: getKey is required
export const t6 = <Select label="N" options={[1]} value={null} onChange={() => {}} getLabel={String} />;

// @ts-expect-error: value must match the option type
export const t7 = <Select<number> label="N" options={[1]} value="1" onChange={() => {}} getLabel={String} getKey={(n) => n} />;

// @ts-expect-error: invalid spinner size
export const t8 = <Spinner size="lg" />;

// @ts-expect-error: Textarea requires a label
export const t9 = <Textarea />;

// @ts-expect-error: Checkbox requires a label
export const t10 = <Checkbox />;

// @ts-expect-error: renderItem is required
export const t11 = <List items={[1]} getKey={(n) => n} />;

// @ts-expect-error: Tab requires a value
export const t12 = <Tab>x</Tab>;
