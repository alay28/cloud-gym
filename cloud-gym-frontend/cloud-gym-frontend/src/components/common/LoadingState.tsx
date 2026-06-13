import {
  Center,
  Loader,
  Stack,
  Text,
} from "@mantine/core";

const LoadingState = () => {
  return (
    <Center mt="xl">
      <Stack align="center">
        <Loader />

        <Text size="sm" c="dimmed">
          Loading...
        </Text>
      </Stack>
    </Center>
  );
};

export default LoadingState;