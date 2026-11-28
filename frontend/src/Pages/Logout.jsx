import * as React from 'react';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import Modal from '@mui/material/Modal';
import { useNavigate } from 'react-router-dom';
import Sidebar from '../Components/Sidebar';

const style = {
    display: "flex",
    flexDirection: "column",
    gap: "2rem",
    position: 'absolute',
    top: '50%',
    left: '50%',
    transform: 'translate(-50%, -50%)',
    width: 400,
    borderRadius: "2rem",
    bgcolor: '#9623fc',
    p: 4,
};

export default function Logout() {

    const navigate = useNavigate();

    const [open, setOpen] = React.useState(true);

    const handleClose = () => {
        setOpen(false);
        navigate('/dashboard');

    }

    const handleLogout = () => {
        localStorage.removeItem("token");
        navigate('/landing');
        setOpen(false);
    }

    return (
        <div style={{
            display: "flex",
            height: "100vh",
            width: '100vw'
        }}>
            <Sidebar />

            <Modal
                open={open}
                onClose={handleClose}
                aria-labelledby="modal-modal-title"
                aria-describedby="modal-modal-description"
            >
                <Box sx={style}>
                    <div id="modal-modal-title" variant="h6" component="h2" style={{ color: "white", display: "flex", justifyContent: "center", fontSize: "1.2rem", fontWeight: "700" }}>
                        Are you Sure ?
                    </div>
                    <div style={{ display: "flex", justifyContent: "space-evenly" }}>
                        <Button style={{ backgroundColor: "#0eb2f2" }} variant='contained' onClick={handleLogout} >Yes</Button>
                        <Button style={{ backgroundColor: "#0eb2f2" }} variant='contained' onClick={handleClose} >No</Button>
                    </div>
                </Box>
            </Modal>
        </div>
    );
}