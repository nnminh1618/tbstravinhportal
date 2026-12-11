import { Box, Card, Group, SimpleGrid, Text, ThemeIcon } from "@mantine/core"
import { IconArrowUpRight } from "@tabler/icons-react"

import type { PortalApp } from "@/data/apps"

import classes from "./AppCard.module.css"

/** Thẻ ứng dụng — luôn mở link gốc trong tab mới */
export function AppCard({ app }: { app: PortalApp }) {
  const { url, name, fullName, icon: Icon, color } = app
  return (
    <Card component="a" href={url} target="_blank" rel="noopener noreferrer" padding="lg" className={classes.card}>
      <Group justify="space-between" align="flex-start">
        <ThemeIcon size={48} radius="md" color={color} className={classes.icon}>
          <Icon size={26} stroke={1.75} />
        </ThemeIcon>
        <IconArrowUpRight size={20} className={classes.open} />
      </Group>
      <Box>
        <Text fw={700}>{name}</Text>
        <Text size="sm" c="dimmed" lineClamp={2}>
          {fullName}
        </Text>
      </Box>
    </Card>
  )
}

/** Lưới thẻ ứng dụng (2 cột trên điện thoại) */
export function AppGrid({ apps }: { apps: PortalApp[] }) {
  return (
    <SimpleGrid cols={{ base: 2, md: 3, lg: 4 }} spacing="md">
      {apps.map((app) => (
        <AppCard key={app.id} app={app} />
      ))}
    </SimpleGrid>
  )
}
