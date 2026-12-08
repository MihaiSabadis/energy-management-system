import { useState } from 'react'
import { Alert, Badge, IconButton, ListItemText, Menu, MenuItem, Snackbar, Typography } from '@mui/material'
import NotificationsIcon from '@mui/icons-material/Notifications'

function describe(n) {
    const [day, time] = n.hourStart.split('T')
    return {
        title: `${n.deviceName}: ${n.totalKwh.toFixed(2)} kWh`,
        detail: `${day}, ${time}–${String(Number(time.slice(0, 2)) + 1).padStart(2, '0')}:00 (max ${n.maxConsumption} kWh)`,
    }
}

export default function NotificationBell({ items, latest, onRemove, onToastClose }) {
    const [anchor, setAnchor] = useState(null)

    return (
        <>
            <IconButton color="inherit" onClick={(e) => setAnchor(e.currentTarget)} sx={{ mr: 2 }}>
                <Badge badgeContent={items.length} color="error">
                    <NotificationsIcon />
                </Badge>
            </IconButton>

            <Menu anchorEl={anchor} open={Boolean(anchor)} onClose={() => setAnchor(null)}>
                {items.length === 0 && (
                    <MenuItem disabled>
                        <Typography variant="body2">No notifications</Typography>
                    </MenuItem>
                )}
                {items.map((n) => {
                    const { title, detail } = describe(n)
                    return (
                        <MenuItem key={n.id} onClick={() => onRemove(n.id)}>
                            <ListItemText primary={`⚠ ${title}`} secondary={detail} />
                        </MenuItem>
                    )
                })}
            </Menu>

            <Snackbar open={Boolean(latest)} autoHideDuration={6000} onClose={onToastClose}
                      anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}>
                {latest ? (
                    <Alert severity="warning" variant="filled" onClose={onToastClose}>
                        Overconsumption: {describe(latest).title}, {describe(latest).detail}
                    </Alert>
                ) : <span />}
            </Snackbar>
        </>
    )
}