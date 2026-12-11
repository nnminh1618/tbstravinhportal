import { Box, Container, Title } from "@mantine/core"

import classes from "./PageBanner.module.css"

/** Dải tiêu đề trang con, nền xanh thương hiệu */
export function PageBanner({ title }: { title: string }) {
  return (
    <Box className={classes.banner}>
      <Container size="lg" py={{ base: "xl", sm: 48 }}>
        <Title order={1} fz={{ base: 26, sm: 34 }} className={classes.title}>
          {title}
        </Title>
      </Container>
    </Box>
  )
}
