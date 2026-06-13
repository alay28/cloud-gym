import { useEffect, useState } from "react";

import {
  Stack,
  Title,
  Card,
  Text,
} from "@mantine/core";
import LoadingState from "../components/common/LoadingState";

import EmptyState from "../components/common/EmptyState";
import { getBookings } from "../services/booking.service";

import type { Booking } from "../types/booking.types";

const MyBookingsPage = () => {
  const [bookings, setBookings] = useState<
    Booking[]
  >([]);

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBookings = async () => {
      try {
        const data = await getBookings();

        setBookings(data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    fetchBookings();
  }, []);

if (loading) {
  return <LoadingState />;
}

if (bookings.length === 0) {
  return (
    <EmptyState
      title="No Bookings Yet"
      description="Your booked gym sessions will appear here."
    />
  );
}

  return (
    <Stack>
      <Title order={2}>
        My Bookings
      </Title>

      {bookings.map((booking) => (
        <Card
          key={booking.bookingId}
          shadow="sm"
          padding="lg"
          radius="md"
          withBorder
        >
          <Stack gap="xs">
            <Text fw={700}>
              {booking.session.title}
            </Text>

            <Text size="sm">
              Trainer:{" "}
              {booking.session.trainerName}
            </Text>

            <Text size="sm">
              Start:{" "}
              {new Date(
                booking.session.startTime
              ).toLocaleString()}
            </Text>

            <Text size="sm">
              End:{" "}
              {new Date(
                booking.session.endTime
              ).toLocaleString()}
            </Text>
          </Stack>
        </Card>
      ))}
    </Stack>
  );
};

export default MyBookingsPage;  