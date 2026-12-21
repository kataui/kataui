import { Button, Card, Icon, Input, Link, Stack } from "@kataui/react";
import "./CardDemo.css";

function SignUp() {
  return (
    <Card background="raised">
      <Stack gap={0.25}>
        <h3>Create an account</h3>
        <p>Start building with Kata UI.</p>
      </Stack>
      <label className="card-demo-field">
        Email
        <Input type="email" placeholder="you@example.com" autoComplete="off" />
      </label>
      <label className="card-demo-field">
        Password
        <Input type="password" placeholder="At least 8 characters" autoComplete="new-password" />
      </label>
      <Button variant="solid">Create account</Button>
      <p>
        Already have an account?{" "}
        <Link href="#sign-in" variant="inline">
          Sign in
        </Link>
      </p>
    </Card>
  );
}

function Stat() {
  return (
    <Card background="sunken" border={0}>
      <Stack gap={0.25}>
        <p className="card-demo-with-icon">
          <Icon icon="chart-line" />
          Monthly visitors
        </p>
        <h3>12,480</h3>
        <p className="card-demo-with-icon">
          <Icon icon="trending-up" />
          8% more than last month
        </p>
      </Stack>
    </Card>
  );
}

function Notification() {
  return (
    <Card>
      <Stack gap={0.25}>
        <h3 className="card-demo-with-icon">
          <Icon icon="bell" />
          New comment
        </h3>
        <p>Sam replied to your post about the 0.4.0 release.</p>
      </Stack>
      <Stack direction="row" gap={0.5}>
        <Button variant="ghost">Dismiss</Button>
        <Button>View</Button>
      </Stack>
    </Card>
  );
}

function Upgrade() {
  return (
    <Card background="raised" border={0} inverse>
      <Stack gap={0.25}>
        <h3>Upgrade to Pro</h3>
        <p>More projects, more seats and priority support.</p>
      </Stack>
      <Stack direction="row">
        <Button variant="solid">Upgrade</Button>
      </Stack>
    </Card>
  );
}

/** "Card demo", as in Figma: real uses of a card. It follows the page's light or dark mode. */
export function CardDemo() {
  return (
    <Stack gap={0.5}>
      <h2>Card demo</h2>
      <p>Various card layout examples.</p>
      <div className="card-demo">
        <SignUp />
        <Stack gap={1.5}>
          <Stat />
          <Notification />
          <Upgrade />
        </Stack>
      </div>
    </Stack>
  );
}
