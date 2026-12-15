import { Button, Stack, Text } from "@mantine/core";

export default function LoadFailed() {
  return (
    <Stack align="center" gap="md" py="xl" px="md" role="alert">
      <Text ta="center">
        This part of the page couldn't load. Check your connection, then try
        again.
      </Text>
      <Button variant="default" onClick={() => window.location.reload()}>
        Try again
      </Button>
    </Stack>
  );
}
