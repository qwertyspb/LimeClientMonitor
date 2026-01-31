"use client";

import { Box, Heading, List } from "@chakra-ui/react";

export default function Page() {
  const tasks = [
    { id: 1, title: "Task 1" },
    { id: 2, title: "Task 2" },
  ];

  return (
    <Box p={4}>
      <Heading mb={4}>Tasks</Heading>
      <List.Root gap="3">
        {tasks.map((task) => (
          <List.Item
            key={task.id}
            p="2"
            borderWidth="1px"
            borderColor="red.500"
            borderRadius="md"
          >
            {task.title}
          </List.Item>
        ))}
      </List.Root>
    </Box>
  );
}
