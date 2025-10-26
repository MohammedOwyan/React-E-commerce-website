import { useContext } from "react";
import { ColorModeContext } from "../theme";
import { Box, Container, IconButton, ListItem, Stack, Typography, useTheme } from "@mui/material";
import { DarkModeOutlined, ExpandMore, LightModeOutlined } from "@mui/icons-material";
import FacebookIcon from "@mui/icons-material/Facebook";
import TwitterIcon from "@mui/icons-material/Twitter";
import InstagramIcon from "@mui/icons-material/Instagram";
import { useState } from "react";
import List from "@mui/material/List";
import ListItemText from "@mui/material/ListItemText";
import MenuItem from "@mui/material/MenuItem";
import Menu from "@mui/material/Menu";

const options = ["AR", "EN"];
const TopNav = () => {
    const colorMode = useContext(ColorModeContext);
    const theme = useTheme();
    const [anchorEl, setAnchorEl] = useState(null);
    const [selectedIndex, setSelectedIndex] = useState(1);
    const open = Boolean(anchorEl);
    const handleClickListItem = (event) => {
        setAnchorEl(event.currentTarget);
    };
    const handleMenuItemClick = (event, index) => {
        setSelectedIndex(index);
        setAnchorEl(null);
    };

    const handleClose = () => {
        setAnchorEl(null);
    };
    return (
        <Box
            sx={{
                bgcolor: "#283445",
            }}
        >
            <Container>
                <Stack direction={"row"} alignItems={"center"}>
                    <Typography
                        sx={{
                            mr: 2,
                            p: "3px 10px",
                            bgcolor: "#D23F57",
                            borderRadius: "12px",
                            fontSize: "12px",
                            fontWeight: "bold",
                            color: "white",
                        }}
                    >
                        HOT
                    </Typography>
                    <Typography
                        sx={{
                            fontSize: "13px",
                            fontWeight: 300,
                            color: "white",
                        }}
                        variant="body2"
                    >
                        Free Express Shiping
                    </Typography>
                    <Box flexGrow={1} />
                    <div>
                        {theme.palette.mode === "light" ? (
                            <IconButton
                                onClick={() => {
                                    localStorage.setItem(
                                        "mode",
                                        theme.palette.mode === "dark" ? "light" : "dark"
                                    );
                                    colorMode.toggleColorMode();
                                }}
                                color="inherit"
                            >
                                <LightModeOutlined sx={{ fontSize: "16px" ,color:"white"}}/>
                            </IconButton>
                        ) : (
                            <IconButton
                                onClick={() => {
                                    localStorage.setItem(
                                        "mode",
                                        theme.palette.mode === "dark" ? "light" : "dark"
                                    );
                                    colorMode.toggleColorMode();
                                }}
                                color="inherit"
                            >
                                <DarkModeOutlined sx={{ fontSize: "16px" ,color:"white"}} />
                            </IconButton>
                        )}
                    </div>
                    <List
                        sx={{p:0,m:0}}
                        component="nav"
                        aria-label="Device settings"
                    >
                        <ListItem
                            id="lock-button"
                            aria-haspopup="listbox"
                            aria-controls="lock-menu"
                            aria-label="when device is locked"
                            aria-expanded={open ? "true" : undefined}
                            onClick={handleClickListItem}
                            sx={{
                                "&:hover":{
                                    cursor: "pointer",
                                },
                                px: 1,
                            }}
                            >
                            <ListItemText
                                sx={{".MuiTypography-root ":{
                                    fontSize: "10px",
                                    color: "white",
                                }}}
                                secondary={options[selectedIndex]}
                                />
                                <ExpandMore sx={{ fontSize: "16px" ,color:"white"}}/>
                        </ListItem>
                    </List>
                    <Menu
                        id="lock-menu"
                        anchorEl={anchorEl}
                        open={open}
                        onClose={handleClose}
                        MenuListProps={{
                            "aria-labelledby": "lock-button",
                            role: "listbox",
                        }}
                    >
                        {options.map((option, index) => (
                            <MenuItem
                                sx={{ 
                                    fontSize: "10px" ,
                                    py: "3px 10px",
                                    minHeight: "10px",
                                }}
                                key={option}
                                selected={index === selectedIndex}
                                onClick={(event) => handleMenuItemClick(event, index)}
                            >
                                {option}
                            </MenuItem>
                        ))}
                    </Menu>
                    <TwitterIcon
                        sx={{
                            fontSize: "16px",
                            color: "white",
                        }}
                    />
                    <FacebookIcon
                        sx={{
                            fontSize: "16px",
                            mx: 2,
                            color: "white",
                        }}
                    />
                    <InstagramIcon
                        sx={{
                            fontSize: "16px",
                            color: "white",
                        }}
                    />
                </Stack>
            </Container>
        </Box>
    );
};

export default TopNav;
