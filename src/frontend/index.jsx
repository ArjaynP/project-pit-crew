import ForgeReconciler, {
  Box,
  Heading,
  Inline,
  SectionMessage,
  Stack,
  Text,
} from '@forge/react';

/**
 * Renders a static pit-crew status board that will later be wired to Jira data.
 * The layout is intentionally simple: a page title, three status cards,
 * and a placeholder command surface where we will add interactions later.
 */
const App = () => (
  <Box padding="xlarge">
    <Stack space="xlarge">
      <Stack space="xsmall">
        <Heading size="large">AI Project Pit-Crew</Heading>
        <Text>
          Get the three highest-impact actions in under ten seconds. We will
          plug live Jira insights into this shell shortly.
        </Text>
      </Stack>

      <Inline space="medium" align="start" shouldWrap>
        <StatusCard
          title="🔴 Critical Bottleneck"
          appearance="error"
          summary="Issue PIT-1023 is blocking 4 downstream tasks and has been idle for 3 days."
          actionHint="Fix this blocker to unblock delivery and stabilize the sprint."
        />
        <StatusCard
          title="🟡 Sprint Risk"
          appearance="warning"
          summary="Sprint scope is 35% above capacity; 2 key stories are still in To Do."
          actionHint="Rebalance workload or descale scope to avoid rollover."
        />
        <StatusCard
          title="🟢 Project Health"
          appearance="success"
          summary="Lead time trending stable; no Sev-1 incidents in the past week."
          actionHint="Maintain momentum and keep an eye on emerging dependencies."
        />
      </Inline>

      <CommanderPlaceholder />
    </Stack>
  </Box>
);

/**
 * Simple card using SectionMessage to keep styling consistent and accessible.
 */
const StatusCard = ({ title, summary, actionHint, appearance }) => (
  <Box padding="none">
    <SectionMessage title={title} appearance={appearance}>
      <Stack space="xsmall">
        <Text>
          <Text weight="bold">Snapshot: </Text>
          {summary}
        </Text>
        <Text>
          <Text weight="bold">Action: </Text>
          {actionHint}
        </Text>
      </Stack>
    </SectionMessage>
  </Box>
);

/**
 * Placeholder area for the future command surface (e.g., chat or controls).
 */
const CommanderPlaceholder = () => (
  <SectionMessage title="Commander Panel" appearance="info">
    <Stack space="xsmall">
      <Text>
        This is where you will ask for live pit-stop recommendations, trigger
        rebalances, and explain why each move matters.
      </Text>
      <Text>For now, this is static copy until we wire the data and controls.</Text>
    </Stack>
  </SectionMessage>
);

ForgeReconciler.render(<App />);
