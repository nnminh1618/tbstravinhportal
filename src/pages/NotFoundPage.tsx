import { Link } from "react-router-dom"
import { Box, Button, Card, Container, Stack, Text, Title } from "@mantine/core"
import { IconHome } from "@tabler/icons-react"

import { Reveal } from "@/components/Reveal"
import { Scene3D, SadCat } from "@/three"

export function NotFoundPage() {
  return (
    <Container size="lg" py="xl">
      <Reveal>
        <Card padding="xl">
          <Stack align="center" gap={4} ta="center">
            <Box w="100%" maw={420} h={{ base: 260, sm: 300 }}>
              <Scene3D>
                <SadCat />
              </Scene3D>
            </Box>
            <Text fz={56} fw={800} c="tbsGreen.9" lh={1}>
              404
            </Text>
            <Title order={1} fz="xl">
              Không tìm thấy trang
            </Title>
            <Button component={Link} to="/" size="md" mt="md" leftSection={<IconHome size={18} />}>
              Về trang chủ
            </Button>
          </Stack>
        </Card>
      </Reveal>
    </Container>
  )
}
