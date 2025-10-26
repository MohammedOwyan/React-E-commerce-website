import { Accordion, AccordionDetails, AccordionSummary, Box, Container, Drawer, IconButton, List, ListItem, ListItemButton, ListItemIcon, ListItemText, Stack, Typography, useMediaQuery } from "@mui/material";
import { useState } from "react";
import Button from "@mui/material/Button";
import Menu from "@mui/material/Menu";
import MenuItem from "@mui/material/MenuItem";
import WindowIcon from '@mui/icons-material/Window';
import { Close, ExpandMoreOutlined, KeyboardArrowRightOutlined } from "@mui/icons-material";
import { SportsEsportsOutlined, ElectricBikeOutlined, LaptopChromebookOutlined, MenuBookOutlined } from "@mui/icons-material";
import { useTheme } from "@emotion/react";
import MenuIcon from '@mui/icons-material/Menu';
import Links from './Links'

const LowerNav = () => {
    const [state, setState] = useState({
        top: false,
        left: false,
        bottom: false,
        right: false,
    });

    const toggleDrawer = (anchor, open) => (event) => {
        if (event.type === 'keydown' && (event.key === 'Tab' || event.key === 'Shift')) {
            return;
        }

        setState({ ...state, [anchor]: open });
    };

    const [anchorEl, setAnchorEl] = useState(null);
    const open = Boolean(anchorEl);
    const handleClick = (event) => {
        setAnchorEl(event.currentTarget);
    };
    const handleClose = () => {
        setAnchorEl(null);
    };
    const theme = useTheme();
    return (
        <Container sx={{ display: "flex", alignItems: "center", justifyContent: "space-between", mt: 5 }}>
            <Box
                sx={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                }}
            >
                <Button
                    id="basic-button"
                    aria-controls={open ? "basic-menu" : undefined}
                    aria-haspopup="true"
                    aria-expanded={open ? "true" : undefined}
                    onClick={handleClick}
                    sx={{
                        width: 222,
                        bgcolor: theme.palette.background.main,
                        color: theme.palette.text.primary,
                    }}
                >
                    <WindowIcon />
                    <Typography
                        sx={{
                            padding: "0",
                            mx: 1,
                            textTransform: "capitalize",
                        }}
                    >
                        Categories
                    </Typography>
                    <Box sx={{ flexGrow: 1 }} />
                    <KeyboardArrowRightOutlined />
                </Button>
                <Menu
                    id="basic-menu"
                    anchorEl={anchorEl}
                    open={open}
                    onClose={handleClose}
                    MenuListProps={{
                        "aria-labelledby": "basic-button",
                    }}
                    sx={{ ".MuiPaper-root": { width: 222, bgcolor: theme.palette.background.main } }}
                >
                    <MenuItem onClick={handleClose}>
                        <ListItemIcon>
                            <ElectricBikeOutlined fontSize="small" />
                        </ListItemIcon>
                        <ListItemText>Bikes</ListItemText>
                    </MenuItem>
                    <MenuItem onClick={handleClose}>
                        <ListItemIcon>
                            <SportsEsportsOutlined fontSize="small" />
                        </ListItemIcon>
                        <ListItemText>Electronics</ListItemText>
                    </MenuItem>
                    <MenuItem onClick={handleClose}>
                        <ListItemIcon>
                            <LaptopChromebookOutlined fontSize="small" />
                        </ListItemIcon>
                        <ListItemText>Books</ListItemText>
                    </MenuItem>
                    <MenuItem onClick={handleClose}>
                        <ListItemIcon>
                            <MenuBookOutlined fontSize="small" />
                        </ListItemIcon>
                        <ListItemText>Games</ListItemText>
                    </MenuItem>
                </Menu>
            </Box>
            {
                useMediaQuery('(min-width:1200px)') && (
                    <Stack direction={"row"} alignItems={"center"} gap={4}>
                        <Links title={"Home"} />
                        <Links title={"Mega menu"} />
                        <Links title={"Full screen menu"} />
                        <Links title={"Pages"} />
                        <Links title={"User account"} />
                        <Links title={"Vendor account"} />
                    </Stack>
                )
            }
            {useMediaQuery('(max-width:1200px)') && (
                <IconButton>
                    <MenuIcon onClick={toggleDrawer("top", true)} />
                </IconButton>
            )}
            <Drawer
                anchor={"top"}
                open={state["top"]}
                onClose={toggleDrawer("top", false)}
                sx={{ ".MuiPaper-root.css-1qdun2q-MuiPaper-root-MuiDrawer-paper": { height: "100%" } }}
            >
                <Box sx={{ width: 444, mx: "auto", mt: 6, position: "relative", pt: 10 }}>
                    <IconButton sx={{ position: "absolute", right: 10, top: 0, "&:hover": { rotate: "180deg", transition: "0.3s", color: "red" } }}>
                        <Close onClick={toggleDrawer("top", false)} />
                    </IconButton>
                    {[
                        { mainLink: "Home", subLinks: ["Link1", "Link2", "Link3"] },
                        { mainLink: "Mega menu", subLinks: ["Link1", "Link2", "Link3"] },
                        { mainLink: "Full screen menu", subLinks: ["Link1", "Link2", "Link3"] },
                        { mainLink: "Pages", subLinks: ["Link1", "Link2", "Link3"] },
                        { mainLink: "User account", subLinks: ["Link1", "Link2", "Link3"] },
                        { mainLink: "Vendor account", subLinks: ["Link1", "Link2", "Link3"] },
                    ].map((item) => {
                        return (
                            <Accordion key={item.mainLink} elevation={0} sx={{ bgcolor: "initial" }}>
                                <AccordionSummary
                                    expandIcon={<ExpandMoreOutlined />}
                                    aria-controls="panel1-content"
                                    id="panel1-header"
                                >
                                    {item.mainLink}
                                </AccordionSummary>
                                <AccordionDetails>
                                    <List>
                                        {item.subLinks.map((link) => {
                                            return (
                                                <ListItem key={link} disablePadding>
                                                    <ListItemButton>
                                                        <ListItemText>{link}</ListItemText>
                                                    </ListItemButton>
                                                </ListItem>
                                            );
                                        })}
                                    </List>
                                </AccordionDetails>
                            </Accordion>
                        )
                    })}
                </Box>
            </Drawer>
        </Container>
    );
};

export default LowerNav;
