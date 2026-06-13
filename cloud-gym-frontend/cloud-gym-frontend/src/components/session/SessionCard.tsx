import {
  Card,
  Text,
  Stack,
  Badge,
  Button,
} from "@mantine/core";

import { notifications } from "@mantine/notifications";

import { modals } from "@mantine/modals";

import {
  useMutation,
  useQueryClient,
} from "@tanstack/react-query";

import { createBooking } from "../../services/booking.service";

type SessionCardProps = {
  session: {
    id: string;
    title: string;
    trainerName?: string;
    startTime: string;
    endTime: string;
    capacity: number;
    availableSlots: number;
  };

  isBooked?: boolean;
};

const SessionCard = ({
  session,
  isBooked,
}: SessionCardProps) => {
  const queryClient = useQueryClient();

  const isFull = session.availableSlots <= 0;

  const bookingMutation = useMutation({
    mutationFn: () => createBooking(session.id),

    onSuccess: async () => {
      notifications.show({
        title: "Success",
        message: "Session booked successfully",
        color: "green",
      });

      await queryClient.invalidateQueries({
        queryKey: ["sessions"],
      });

      await queryClient.invalidateQueries({
        queryKey: ["bookings"],
      });
    },

    onError: (error: any) => {
      notifications.show({
        title: "Booking Failed",
        message:
          error?.response?.data?.message ||
          "Something went wrong",
        color: "red",
      });
    },
  });

  const handleBooking = () => {
    modals.openConfirmModal({
      title: "Confirm Booking",

      children: (
        <Text size="sm">
          Do you want to book this session?
        </Text>
      ),

      labels: {
        confirm: "Book Session",
        cancel: "Cancel",
      },

      confirmProps: {
        color: "blue",
      },

      onConfirm: () => {
        bookingMutation.mutate();
      },
    });
  };

  return (
    <Card
      shadow="sm"
      padding="lg"
      radius="md"
      withBorder
    >
      <Stack>
        <Text fw={700} size="lg">
          {session.title}
        </Text>

        <Text size="sm" c="dimmed">
          Trainer: {session.trainerName || "N/A"}
        </Text>

        <Text size="sm">
          Start:{" "}
          {new Date(
            session.startTime
          ).toLocaleString()}
        </Text>

        <Text size="sm">
          End:{" "}
          {new Date(
            session.endTime
          ).toLocaleString()}
        </Text>

        <Badge
          color={isFull ? "red" : "green"}
          variant="light"
        >
          {isFull
            ? "Session Full"
            : `${session.availableSlots} Slots Left`}
        </Badge>

        <Button
          fullWidth
          mt="md"
          onClick={handleBooking}
          loading={bookingMutation.isPending}
          disabled={isBooked || isFull}
        >
          {isBooked
            ? "Already Booked"
            : isFull
            ? "Session Full"
            : "Book Session"}
        </Button>
      </Stack>
    </Card>
  );
};

export default SessionCard;