import type { ReactNode } from "react";

import {
  AppShell,
  Group,
  Title,
  Button,
} from "@mantine/core";

import { Link } from "react-router-dom";

type AppLayoutProps = {
  children: ReactNode;
};

const AppLayout = ({
  children,
}: AppLayoutProps) => {
  return (
    <AppShell padding="md">
      <AppShell.Header p="md">
        <Group justify="space-between">
          <Title order={3}>
            Cloud Gym
          </Title>

          <Group>
            <Button
              component={Link}
              to="/sessions"
              variant="light"
            >
              Sessions
            </Button>

            <Button
              component={Link}
              to="/bookings"
              variant="light"
            >
              My Bookings
            </Button>
          </Group>
        </Group>
      </AppShell.Header>

      <AppShell.Main pt={80}>
        {children}
      </AppShell.Main>
    </AppShell>
  );
};

export default AppLayout;