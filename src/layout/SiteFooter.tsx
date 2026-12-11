import { Link } from "react-router-dom"
import { Anchor, Box, Container, Divider, Group, Text } from "@mantine/core"

import { BrandLockup } from "@/components/BrandLockup"
import { NAV_ITEMS } from "@/data/nav"

/** Chân trang cổng thông tin */
export function SiteFooter() {
  return (
    <Box component="footer" bg="white" pb="env(safe-area-inset-bottom)">
      <Divider />
      <Container size="lg" py="xl">
        <Group justify="space-between" gap="lg">
          <BrandLockup />
          <Group gap="lg" component="nav" aria-label="Liên kết chân trang">
            {NAV_ITEMS.map(({ to, label }) => (
              <Anchor key={to} component={Link} to={to} size="sm" c="dimmed">
                {label}
              </Anchor>
            ))}
          </Group>
        </Group>
        <Text size="xs" c="dimmed" mt="lg">
          © {new Date().getFullYear()} TBS Group
        </Text>
      </Container>
    </Box>
  )
}
