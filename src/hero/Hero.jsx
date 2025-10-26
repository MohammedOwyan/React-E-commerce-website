import { ArrowForward } from "@mui/icons-material";
import { Box, Button, Container, Link, Stack, Typography } from "@mui/material";
import "swiper/css";
import "swiper/css/pagination";
import "../index.css";
import { Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import "./swiper.css";
import { useTheme } from "@emotion/react";

function Hero() {
    const theme = useTheme()
    const slides = [
        { id: 1, img: "imgs/banner-15.jpg", text: "MEN" },
        { id: 2, img: "imgs/banner-25.jpg", text: "WOMEN" }
    ]
    return (
        <Container sx={{ mt: 2.5, display: "flex", alignItems: "center", gap: 2 }}>
            <Swiper
                pagination={{
                    dynamicBullets: true,
                }}
                modules={[Pagination]}
                className="mySwiper"
            >
                {slides.map((slide) => (
                    <SwiperSlide key={ slide.id } className="parent-swiper">
                        <img src={ slide.img } alt="" />
                        <Box
                            sx={{
                                [theme.breakpoints.up('sm')]: {
                                    position: "absolute", left: "10%", textAlign: "left"
                                },
                                [theme.breakpoints.down('sm')]: {
                                    pt: 4,
                                    pb: 6
                                }
                            }}

                        // sx={{ position: "absolute", left: "10%", textAlign: "left" }}
                        >
                            <Typography
                                sx={{
                                    color: "#222",
                                }}
                                variant="h5"
                            >
                                LIFESTYLE COLLECTION
                            </Typography>
                            <Typography
                                sx={{
                                    color: "#222",
                                    fontWeight: 400,
                                    my: 1,
                                }}
                                variant="h3"
                            >
                                { slide.text }
                            </Typography>
                            <Stack
                                sx={{
                                    justifyContent: "center",
                                }}
                                direction={"row"}
                                alignItems={"center"}
                            >
                                <Typography color={"#333"} mr={1} variant="h4">
                                    SALE UP TO
                                </Typography>
                                <Typography color={"#D23F57"} variant="h4">
                                    30% OFF
                                </Typography>
                            </Stack>
                            <Typography
                                sx={{
                                    color: "#000",
                                    fontWeight: 300,
                                    my: 1,
                                }}
                            >
                                Get Free Shipping On Orders Over $99.00
                            </Typography>
                            <Button
                                sx={{
                                    px: 5,
                                    py: 1,
                                    backgroundColor: "#222",
                                    boxShadow: "0px 4px 16px rgba(43, 52, 69, 0.1)",
                                    color: "#fff",
                                    borderRadius: "1px",
                                    "&:hover": {
                                        bgcolor: "#151515",
                                        boxShadow: "#0px 4px 16px rgba(43, 52, 69, 0.1)",
                                    },
                                }}
                            >
                                SHOP NOW
                            </Button>
                        </Box>
                    </SwiperSlide>
                ))}
            </Swiper>
            <Box sx={{ display: { xs: "none", md: "block", minWidth: "26.6%" } }}>
                <Box sx={{ position: "relative" }}>
                    <img width={"100%"} src="imgs\banner-17.jpg" alt="" />
                    <Stack
                        sx={{
                            position: "absolute",
                            top: "50%",
                            left: 31,
                            transform: "translateY(-50%)",
                        }}
                    >
                        <Typography
                            variant="caption"
                            sx={{ color: "#283445", fontSize: "18px" }}
                        >
                            NEW ARRIVALS
                        </Typography>
                        <Typography
                            variant="h6"
                            sx={{ color: "#283445", lineHeight: "16px", mt: 1 }}
                        >
                            SUMMER
                        </Typography>
                        <Typography variant="h6" sx={{ color: "#283445" }}>
                            Sale 20% OFF
                        </Typography>
                        <Link
                            sx={{
                                color: "#283445",
                                display: "flex",
                                alignItems: "center",
                                gap: "5px",
                                transition: "0.2s",
                                "&:hover": {
                                    color: "#D23F57",
                                },
                            }}
                            href="#"
                            underline="none"
                        >
                            shop now
                            <ArrowForward />
                        </Link>
                    </Stack>
                </Box>
                <Box sx={{ position: "relative" }}>
                    <img width={"100%"} src="imgs\banner-16.jpg" alt="" />
                    <Stack
                        sx={{
                            position: "absolute",
                            top: "50%",
                            left: 31,
                            transform: "translateY(-50%)",
                        }}
                    >
                        <Typography
                            variant="caption"
                            sx={{ color: "#283445", fontSize: "18px" }}
                        >
                            NEW ARRIVALS
                        </Typography>
                        <Typography
                            variant="h6"
                            sx={{ color: "#283445", lineHeight: "16px", mt: 1 }}
                        >
                            SUMMER
                        </Typography>
                        <Typography variant="h6" sx={{ color: "#283445" }}>
                            Sale 20% OFF
                        </Typography>
                        <Link
                            sx={{
                                color: "#283445",
                                display: "flex",
                                alignItems: "center",
                                gap: "5px",
                                transition: "0.2s",
                                "&:hover": {
                                    color: "#D23F57",
                                },
                            }}
                            href="#"
                            underline="none"
                        >
                            shop now
                            <ArrowForward />
                        </Link>
                    </Stack>
                </Box>
            </Box>
        </Container>
    );
}

export default Hero;
