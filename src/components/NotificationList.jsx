import React, { useContext } from "react";
import { NotificationContext } from "../contexts/NotificationContext";
import { Box, Button, VStack, HStack, Text } from "@chakra-ui/react";

export const NotificationList = () => {
  const { notifications, markAllAsRead, stopNotifications, addNotification } =
    useContext(NotificationContext);

  return (
    <Box p="4" maxW="400px" mx="auto">
      <HStack mb="4" spacing="4">
        <Button onClick={markAllAsRead} colorScheme="green">
          Mark All as Read
        </Button>
        <Button onClick={stopNotifications} colorScheme="red">
          Stop Notifications
        </Button>
        <Button
          onClick={() => addNotification("Manual notification")}
          colorScheme="blue"
        >
          Add Notification
        </Button>
      </HStack>

      <VStack spacing="2" align="stretch">
        {notifications.length === 0 && <Text>No notifications yet</Text>}
        {notifications.map((n) => (
          <Box
            key={n.id}
            p="2"
            bg={n.read ? "gray.100" : "yellow.100"}
            borderRadius="md"
          >
            <Text fontWeight={n.read ? "normal" : "bold"}>{n.message}</Text>
          </Box>
        ))}
      </VStack>
    </Box>
  );
};
