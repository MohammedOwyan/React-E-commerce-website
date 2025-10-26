import { Container, IconButton, ListItem, Stack, Typography } from "@mui/material";
import SearchIcon from '@mui/icons-material/Search';
import { styled } from '@mui/material/styles';
import InputBase from '@mui/material/InputBase';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import Badge from '@mui/material/Badge';
import List from '@mui/material/List';
import ListItemText from '@mui/material/ListItemText';
import MenuItem from '@mui/material/MenuItem';
import Menu from '@mui/material/Menu';
import { useState } from "react";
import { useTheme } from "@emotion/react";
import { ExpandMore, PersonOutlined, ShoppingCartOutlined } from "@mui/icons-material";

const options = [
    'All Categories',
    'CAR',
    'Clothes',
    'Electronics',
];
const Search = styled('div')(({ theme }) => ({
    position: 'relative',
    borderRadius: theme.shape.borderRadius,
    border: '1px solid #777',
    flexGrow: 0.4,
    '&:hover': {
        border: "solid 1px #333",
        cursor: "pointer",
    },
    marginRight: theme.spacing(2),
    marginLeft: 0,
    minWidth: 300,
    [theme.breakpoints.up('sm')]: {
        marginLeft: theme.spacing(3),
        width: 'auto',
    },
}));

const SearchIconWrapper = styled('div')(({ theme }) => ({
    padding: theme.spacing(0, 2),
    height: '100%',
    position: 'absolute',
    pointerEvents: 'none',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    color: '#777',
}));

const StyledInputBase = styled(InputBase)(({ theme }) => ({
    color: 'inherit',
    '& .MuiInputBase-input': {
        padding: theme.spacing(1, 1, 1, 0),
        // vertical padding + font size from searchIcon
        paddingLeft: `calc(1em + ${theme.spacing(4)})`,
        transition: theme.transitions.create('width'),
        width: '100%',
        [theme.breakpoints.up('md')]: {
            width: '20ch',
        },
    },
}));
const StyledBadge = styled(Badge)(({ theme }) => ({
    '& .MuiBadge-badge': {
        right: -3,
        top: 13,
        border: `2px solid ${theme.palette.background.paper}`,
        padding: '0 4px',
    },
}));
const MidNav = () => {
    const [anchorEl, setAnchorEl] = useState(null);
    const [selectedIndex, setSelectedIndex] = useState(0);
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

    const theme = useTheme();
    return (
        <Container sx={{ my: 2, display: "flex", justifyContent: "space-between" ,alignItems:"center"}}>
            <Stack alignItems={"center"}>
                <ShoppingCartOutlined />
                <Typography variant="body2">E-commerce</Typography>
            </Stack>
            <Search sx={{display:"flex",borderRadius:"22px",justifyContent:"space-between",".MuiInputBase-input":{flexGrow: 1}}}>
                <SearchIconWrapper>
                    <SearchIcon />
                </SearchIconWrapper>
                <StyledInputBase
                    sx={{flexGrow:1}}
                    placeholder="Search…"
                    inputProps={{ 'aria-label': 'search' }}
                />
                <div>
                    <List
                        component="nav"
                        aria-label="Device settings"
                        sx={{ 
                            bgcolor: theme.palette.background.main ,
                            borderTopRightRadius:"22px",
                            borderBottomRightRadius:"22px",
                            p:0
                        }}
                    >
                        <ListItem
                            id="lock-button"
                            aria-haspopup="listbox"
                            aria-controls="lock-menu"
                            aria-label="when device is locked"
                            aria-expanded={open ? 'true' : undefined}
                            onClick={handleClickListItem}
                        >
                            <ListItemText
                                secondary={options[selectedIndex]}
                                sx={{width:93,textAlign:"center","&:hover":{cursor:"pointer"}}}
                            />
                            <ExpandMore />
                        </ListItem>
                    </List>
                    <Menu
                        id="lock-menu"
                        anchorEl={anchorEl}
                        open={open}
                        onClose={handleClose}
                        MenuListProps={{
                            'aria-labelledby': 'lock-button',
                            role: 'listbox',
                        }}
                    >
                        {options.map((option, index) => (
                            <MenuItem
                                sx={{fontSize:"13px"}}
                                key={option}
                                selected={index === selectedIndex}
                                onClick={(event) => handleMenuItemClick(event, index)}
                            >
                                {option}
                            </MenuItem>
                        ))}
                    </Menu>
                </div>
            </Search>
            <Stack direction={"row"}>
                <IconButton>
                    <PersonOutlined />
                </IconButton>
                <IconButton aria-label="cart">
                    <StyledBadge badgeContent={4} color="primary">
                        <ShoppingCartIcon />
                    </StyledBadge>
                </IconButton>
            </Stack>
        </Container>
    )
}

export default MidNav;
