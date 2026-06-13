import {
  Center,
  Stack,
  Text,
  Title,
} from "@mantine/core";

type EmptyStateProps = {
  title: string;

  description: string;
};

const EmptyState = ({
  title,
  description,
}: EmptyStateProps) => {
  return (
    <Center mt="xl">
      <Stack align="center">
        <Title order={3}>
          {title}
        </Title>

        <Text c="dimmed">
          {description}
        </Text>
      </Stack>
    </Center>
  );
};

export default EmptyState;