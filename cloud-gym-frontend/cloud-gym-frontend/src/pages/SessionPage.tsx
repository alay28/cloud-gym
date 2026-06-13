import {
  SimpleGrid,
  Container,
  Title,
  Loader,
  Center,
  Text,
  Stack,
} from "@mantine/core";

import { useQuery } from "@tanstack/react-query";

import SessionCard from "../components/session/SessionCard";

import { getSessions } from "../services/session.service";

const SessionPage = () => {
  const {
    data: sessions,
    isLoading,
    isError,
  } = useQuery({
    queryKey: ["sessions"],
    queryFn: getSessions,
  });

  if (isLoading) {
    return (
      <Center mt="xl">
        <Loader size="lg" />
      </Center>
    );
  }

  if (isError) {
    return (
      <Center mt="xl">
        <Text c="red" fw={600}>
          Failed to load sessions
        </Text>
      </Center>
    );
  }

  if (!sessions || sessions.length === 0) {
    return (
      <Center mt="xl">
        <Text c="dimmed">
          No sessions available
        </Text>
      </Center>
    );
  }

  return (
    <Container size="lg" py="xl">
      <Stack mb="xl">
        <Title order={2}>Available Sessions</Title>
      </Stack>

      <SimpleGrid cols={{ base: 1, sm: 2, lg: 3 }}>
        {sessions.map((session: any) => (
          <SessionCard
            key={session.id}
            session={session}
          />
        ))}
      </SimpleGrid>
    </Container>
  );
};

export default SessionPage;