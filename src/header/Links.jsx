import { ExpandMoreOutlined, KeyboardArrowRightOutlined } from "@mui/icons-material";
import { Box, List, ListItem, ListItemButton, ListItemText, Paper, Typography } from "@mui/material";

function Links({ title }) {
    return (
        <Box sx={{ position: "relative", display: "flex", alignItems: "center", ":hover .show-when-hover": { display: "block" }, ":hover": { cursor: "pointer" } }}>
            <Typography variant="body1">
                {title}
            </Typography>
            <ExpandMoreOutlined />
            <Box className="show-when-hover" sx={{ display: "none", position: "absolute", right: 0, top: "100%", minWidth: 170, left: "50%", transform: "translateX(-50%)", zIndex: 2 }}>
                <Paper sx={{ mt: 2 }}>
                    <List>
                        <ListItem disablePadding>
                            <ListItemButton sx={{ display: "flex", p: 0, px: 1.5 }}>
                                <ListItemText sx={{ ".MuiTypography-root": { fontWeight: 300, fontSize: "15px" } }} primary="Dashboard" />
                            </ListItemButton>
                        </ListItem>
                        <ListItem sx={{ position: "relative", ":hover .sub-links": { display: "block" } }} disablePadding>
                            <ListItemButton sx={{ display: "flex", p: 0, px: 1.5 }}>
                                <ListItemText sx={{ ".MuiTypography-root": { fontWeight: 300, fontSize: "15px" } }} primary="Products" />
                                <Box sx={{ flexGrow: 1 }} />
                                <KeyboardArrowRightOutlined />
                            </ListItemButton>
                            <Box className="sub-links" sx={{ display: "none", minWidth: 170, position: "absolute", top: 0, left: "100%" }}>
                                <Paper sx={{ ml: 1 }}>
                                    <List>
                                        <ListItem disablePadding>
                                            <ListItemButton sx={{ display: "flex", p: 0, px: 1.5 }}>
                                                <ListItemText sx={{ ".MuiTypography-root": { fontWeight: 300, fontSize: "15px" } }} primary="Add Product" />
                                            </ListItemButton>
                                        </ListItem>
                                        <ListItem disablePadding>
                                            <ListItemButton sx={{ display: "flex", p: 0, px: 1.5 }} component="a" href="#simple-list">
                                                <ListItemText sx={{ ".MuiTypography-root": { fontWeight: 300, fontSize: "15px" } }} primary="Edit Product" />
                                            </ListItemButton>
                                        </ListItem>
                                    </List>
                                </Paper>
                            </Box>
                        </ListItem>
                        <ListItem disablePadding>
                            <ListItemButton sx={{ display: "flex", p: 0, px: 1.5 }}>
                                <ListItemText sx={{ ".MuiTypography-root": { fontWeight: 300, fontSize: "15px" } }} primary="Orders" />
                            </ListItemButton>
                        </ListItem>
                        <ListItem disablePadding>
                            <ListItemButton sx={{ display: "flex", p: 0, px: 1.5 }}>
                                <ListItemText sx={{ ".MuiTypography-root": { fontWeight: 300, fontSize: "15px" } }} primary="Profile" />
                            </ListItemButton>
                        </ListItem>
                    </List>
                </Paper>
            </Box>
        </Box>
    )
}

export default Links