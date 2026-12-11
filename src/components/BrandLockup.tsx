import { Divider, Group, Image, Stack, Text } from "@mantine/core"

import classes from "./BrandLockup.module.css"

/** Logo TBS đầy đủ + tên cổng thông tin hai dòng (dùng ở header) */
export function BrandLockup() {
  return (
    <Group gap="sm" wrap="nowrap">
      <Image src="/logo-tbs.webp" alt="TBS Group" h={32} w="auto" fit="contain" />
      <Divider orientation="vertical" />
      <Stack gap={0}>
        <Text size="sm" fw={700} c="tbsGreen.9" lh={1.25} className={classes.line}>
          TBS TRÀ VINH
        </Text>
        <Text size="xs" c="dimmed" lh={1.25} className={classes.line}>
          CỔNG THÔNG TIN NỘI BỘ
        </Text>
      </Stack>
    </Group>
  )
}
