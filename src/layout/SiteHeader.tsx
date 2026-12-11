import { useEffect, useState } from "react"
import { Link, useLocation } from "react-router-dom"
import { ActionIcon, Burger, Button, Container, Drawer, FloatingIndicator, Group, Kbd, NavLink, Stack, UnstyledButton, useMantineTheme } from "@mantine/core"
import { useDisclosure, useMediaQuery } from "@mantine/hooks"
import { spotlight } from "@mantine/spotlight"
import { IconSearch } from "@tabler/icons-react"

import { BrandLockup } from "@/components/BrandLockup"
import { NAV_ITEMS, isNavActive } from "@/data/nav"

import { useSearchShortcut } from "./useSearchShortcut"
import classes from "./SiteHeader.module.css"

/** Header cổng thông tin: logo, menu ngang (máy tính) hoặc ngăn kéo (điện thoại), tìm nhanh */
export function SiteHeader() {
  const { pathname } = useLocation()
  const shortcut = useSearchShortcut()
  const [drawerOpened, drawer] = useDisclosure(false)
  const [navRoot, setNavRoot] = useState<HTMLElement | null>(null)
  const [activeLink, setActiveLink] = useState<HTMLElement | null>(null)
  const active = NAV_ITEMS.find((item) => isNavActive(pathname, item.to))?.to
  const theme = useMantineTheme()
  const isDesktop = useMediaQuery(`(min-width: ${theme.breakpoints.md})`)

  // Ngăn kéo chỉ dành cho màn hẹp: đóng khi màn hình rộng ra
  useEffect(() => {
    if (isDesktop) drawer.close()
  }, [isDesktop, drawer])

  return (
    <header className={classes.header}>
      <Container size="lg" className={classes.inner}>
        <Group h="100%" justify="space-between" wrap="nowrap">
          <UnstyledButton component={Link} to="/" aria-label="Trang chủ">
            <BrandLockup />
          </UnstyledButton>

          <Group h="100%" gap={0} visibleFrom="md" component="nav" aria-label="Menu chính" ref={setNavRoot} className={classes.nav}>
            {NAV_ITEMS.map(({ to, label }) => (
              <UnstyledButton
                key={to}
                component={Link}
                to={to}
                ref={to === active ? setActiveLink : undefined}
                className={classes.link}
                data-active={to === active || undefined}
                aria-current={to === active ? "page" : undefined}
              >
                {label}
              </UnstyledButton>
            ))}
            <FloatingIndicator target={activeLink} parent={navRoot} className={classes.indicator} />
          </Group>

          <Group gap="xs" wrap="nowrap">
            <Button
              variant="default"
              visibleFrom="md"
              leftSection={<IconSearch size={16} />}
              rightSection={<Kbd size="xs" aria-hidden>{shortcut}</Kbd>}
              onClick={spotlight.open}
              fw={400}
              c="gray.7"
            >
              Tìm kiếm
            </Button>
            <ActionIcon variant="subtle" color="gray" size="lg" hiddenFrom="md" onClick={spotlight.open} aria-label="Tìm kiếm">
              <IconSearch size={20} />
            </ActionIcon>
            <Burger opened={drawerOpened} onClick={drawer.toggle} hiddenFrom="md" size="sm" aria-label="Menu" aria-expanded={drawerOpened} />
          </Group>
        </Group>
      </Container>

      <Drawer opened={drawerOpened} onClose={drawer.close} position="right" size="80%" title="Menu" hiddenFrom="md">
        <Stack gap={4} component="nav" aria-label="Menu chính">
          {NAV_ITEMS.map(({ to, label, icon: Icon }) => (
            <NavLink
              key={to}
              component={Link}
              to={to}
              label={label}
              leftSection={<Icon size={20} stroke={1.75} />}
              active={isNavActive(pathname, to)}
              aria-current={isNavActive(pathname, to) ? "page" : undefined}
              onClick={drawer.close}
              fw={500}
              py="sm"
            />
          ))}
        </Stack>
      </Drawer>
    </header>
  )
}
