import { Badge, Card, Flex, Heading, Text } from "@chakra-ui/react";

function StatCard({ label, value, badge }) {
  return (
    <Card.Root
      bg="rgba(17, 24, 39, 0.72)"
      border="1px solid"
      borderColor="whiteAlpha.200"
      color="gray.100"
    >
      <Card.Body>
        <Text color="gray.300" fontSize="sm">
          {label}
        </Text>
        <Flex justify="space-between" align="center" mt={2}>
          <Heading size="md" color="white">
            {value}
          </Heading>
          {badge && <Badge colorPalette={badge}>Live</Badge>}
        </Flex>
      </Card.Body>
    </Card.Root>
  );
}

export default StatCard;
