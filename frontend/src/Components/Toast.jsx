
import Snackbar from '@mui/material/Snackbar';
import Alert from '@mui/material/Alert';

export default function Toast({ alert, onClose, left }) {
    return (
        <Snackbar
            open={!!alert}
            autoHideDuration={3000}
            onClose={onClose}
            anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
        >
            <Alert onClose={onClose} severity={alert?.type} variant="filled" sx={{ width: "40%", position: "fixed", bottom: "0", left: { left } }}>
                {alert?.message}
            </Alert>
        </Snackbar>
    );
}