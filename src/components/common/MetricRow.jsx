import { Box, Flex, Progress, Text } from "@chakra-ui/react";

function MetricRow({ label, value }) {
  return (
    <Box>
      <Flex justify="space-between" mb={1}>
        <Text>{label}</Text>
        <Text>{value}%</Text>
      </Flex>
      <Progress.Root value={value}>
        <Progress.Track bg="gray.700" rounded="sm">
          <Progress.Range bg="blue.500" />
        </Progress.Track>
      </Progress.Root>
    </Box>
  );
}

export default MetricRow;
