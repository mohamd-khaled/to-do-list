import * as React from 'react';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Typography from '@mui/material/Typography';
import Grid from '@mui/material/Grid';
import IconButton from '@mui/material/IconButton';
import CheckIcon from '@mui/icons-material/Check';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import { useContext } from 'react';
import { ToastContext } from '../Context/ToastContext';



export default function ToDo ({todo, dispatch, confirmDeleteButton, confirmEditButton}){
    const {showHideToast} = useContext(ToastContext);

    function handleCheckClick(){
        dispatch({type: "done", payload: {id: todo.id}})
        todo.isCompleted? showHideToast("تم إضافة المهمة للمهام المنجزة") : showHideToast("تم ازالة المهمة من المهام المنجزة");
    }

    function handleDeleteClick(){
        confirmDeleteButton(todo);
    }

    function handleEditClick(){
        confirmEditButton(todo);
    }

    return (
        <>

            <Card sx={{ minWidth: 275,  backgroundColor: "#283593" , color: "white", marginTop: "10px"}}>
                <CardContent>
                    <Grid container spacing={2}>
                        <Grid size={8}>
                            <Typography variant="h5" sx={{textAlign: "right", textDecoration:todo.isCompleted? "line-through" : "none"}}>{todo.title}</Typography>
                            <Typography variant="h6" sx={{textAlign: "right"}}>{todo.details}</Typography>
                        </Grid>
                        <Grid size={4} display="flex" justifyContent="space-around" alignItems="center">
                            <IconButton className="iconbutton" onClick={() => handleCheckClick()} aria-label="check" style={{ color: todo.isCompleted ? "white":"#8bc34a", backgroundColor: todo.isCompleted ? "#8bc34a" : "white", border:"solid #8bc34a 3px" }}>
                                <CheckIcon />
                            </IconButton>
                            <IconButton className="iconbutton" onClick={() => handleEditClick()} aria-label="edit" style={{ color: "#1769aa", backgroundColor: "white", border:"solid #1769aa 3px" }}>
                                <EditIcon />
                            </IconButton>
                            <IconButton className="iconbutton" onClick={() => handleDeleteClick()} aria-label="delete" style={{ color: "#b23c17", backgroundColor: "white", border:"solid #b23c17 3px" }}>
                                <DeleteIcon />
                            </IconButton>
                        </Grid>
                    </Grid>
                </CardContent>
            </Card>
        </>
    );
}