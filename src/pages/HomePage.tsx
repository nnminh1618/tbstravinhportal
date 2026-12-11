import { Link } from "react-router-dom"
import { Anchor, Box, Card, Container, EmptyState, Grid, Group, Kbd, NavLink, Stack, Text, ThemeIcon, Title, UnstyledButton } from "@mantine/core"
import { spotlight } from "@mantine/spotlight"
import { IconBell, IconExternalLink, IconSearch, IconSparkles } from "@tabler/icons-react"
import type { ReactNode } from "react"

import { LiveClock, useNow } from "@/components/LiveClock"
import { Reveal } from "@/components/Reveal"
import { APPS } from "@/data/apps"
import { useSearchShortcut } from "@/layout/useSearchShortcut"
import { Scene3D, WavingRobot } from "@/three"

import classes from "./HomePage.module.css"

function greeting(hour: number) {
  if (hour < 11) return "Chào buổi sáng"
  if (hour < 13) return "Chào buổi trưa"
  if (hour < 18) return "Chào buổi chiều"
  return "Chào buổi tối"
}

const dateFormat = new Intl.DateTimeFormat("vi-VN", { weekday: "long", day: "numeric", month: "long", year: "numeric" })

export function HomePage() {
  const now = useNow()
  const shortcut = useSearchShortcut()

  return (
    <>
      <Box component="section" className={classes.hero}>
        <Container size="lg">
          <Grid gap={0} align="center">
            <Grid.Col span={{ base: 12, sm: 7 }}>
              <Reveal>
                <Stack gap="lg" py={{ base: 32, sm: 56 }} pb={{ base: 0, sm: 56 }}>
                  <Group gap="xs" fz="sm" className={classes.meta}>
                    <Text span inherit tt="capitalize">
                      {dateFormat.format(now)}
                    </Text>
                    <Text span inherit aria-hidden>
                      ·
                    </Text>
                    <LiveClock now={now} />
                  </Group>
                  <Title order={1} fz={{ base: 32, sm: 44 }} lh={1.1} c="white">
                    {greeting(now.getHours())}
                    <Text span inherit c="tbsLime.6">
                      !
                    </Text>
                  </Title>
                  <UnstyledButton className={classes.search} onClick={spotlight.open}>
                    <IconSearch size={18} />
                    <Text span flex={1} fz="sm">
                      Tìm ứng dụng, trang...
                    </Text>
                    <Kbd size="xs" visibleFrom="sm" aria-hidden>
                      {shortcut}
                    </Kbd>
                  </UnstyledButton>
                </Stack>
              </Reveal>
            </Grid.Col>
            <Grid.Col span={{ base: 12, sm: 5 }}>
              <Box className={classes.stage}>
                <Scene3D>
                  <WavingRobot />
                </Scene3D>
              </Box>
            </Grid.Col>
          </Grid>
        </Container>
      </Box>

      <Container size="lg" py="xl">
        <Grid gap="lg">
          <Grid.Col span={{ base: 12, md: 8 }}>
            <Reveal order={1}>
              <Section title="Thông báo mới" icon={<IconBell size={20} stroke={1.75} />} to="/notifications">
                <EmptyState variant="light" icon={<IconBell size={22} stroke={1.75} />} title="Chưa có thông báo" py={48} />
              </Section>
            </Reveal>
          </Grid.Col>
          <Grid.Col span={{ base: 12, md: 4 }}>
            <Stack gap="lg">
              <Reveal order={2}>
                <Section title="Ứng dụng nội bộ" to="/apps">
                  <Stack gap={4}>
                    {APPS.map(({ id, name, fullName, url, icon: Icon, color }) => (
                      <NavLink
                        key={id}
                        component="a"
                        href={url}
                        target="_blank"
                        rel="noopener noreferrer"
                        label={name}
                        description={fullName}
                        fw={600}
                        leftSection={
                          <ThemeIcon color={color} size={40} radius="md">
                            <Icon size={22} stroke={1.75} />
                          </ThemeIcon>
                        }
                        rightSection={<IconExternalLink size={16} />}
                      />
                    ))}
                  </Stack>
                </Section>
              </Reveal>
              <Reveal order={3}>
                <Section title="Tiện ích" to="/utilities">
                  <EmptyState size="sm" variant="light" icon={<IconSparkles size={20} stroke={1.75} />} title="Sắp ra mắt" py="md" />
                </Section>
              </Reveal>
            </Stack>
          </Grid.Col>
        </Grid>
      </Container>
    </>
  )
}

function Section({ title, icon, to, children }: { title: string; icon?: ReactNode; to: string; children: ReactNode }) {
  return (
    <Card padding="lg">
      <Group justify="space-between" mb="md">
        <Group gap="sm">
          {icon && (
            <ThemeIcon variant="light" size={36} radius="md">
              {icon}
            </ThemeIcon>
          )}
          <Title order={2} fz="lg">
            {title}
          </Title>
        </Group>
        <Anchor component={Link} to={to} size="sm" fw={500}>
          Tất cả
        </Anchor>
      </Group>
      {children}
    </Card>
  )
}
