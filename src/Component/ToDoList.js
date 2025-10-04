import * as React from 'react';
import Container from '@mui/material/Container';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';

import ToDo from './ToDo';
import Grid from '@mui/material/Grid';
import TextField from '@mui/material/TextField';
import { useContext, useState, useEffect, useMemo, useReducer } from 'react';
import { ToastContext } from '../Context/ToastContext';
import ToDosReducer from '../Reducers/ToDoReducer'
import ToggleButton from '@mui/material/ToggleButton';
import ToggleButtonGroup from '@mui/material/ToggleButtonGroup';


import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogContentText from '@mui/material/DialogContentText';
import DialogTitle from '@mui/material/DialogTitle';

export default function ToDoList (){
    const {showHideToast} = useContext(ToastContext);
    const [toDos, dispatch] = useReducer(ToDosReducer, [])
    const [title, setTitle] = useState("");

    const [displayToDoType, setDisplayToDoType] = useState("all");
    const [confirmDelete, setConfirmDelete] = React.useState(false);
    const [dialogToDo, setDialogToDo] = React.useState(null);

    const [confirmEdit, setConfirmEdit] = React.useState(false);
    const [editedToDO, setEDitedToDo] = React.useState({title: "", details: ""})

    useEffect(() => {dispatch({type: "get"})}, []);

    function handleAddClick(){
        dispatch({type: "add", payload: {title: title}});
        setTitle("");
        showHideToast("تم إضافة المهمة بنجاح");
    }

    function changeDisplayType(e){
        setDisplayToDoType(e.target.value);
        
    }

    function showDeleteConfirm(todo){
        setDialogToDo(todo);
        setConfirmDelete(true);
    }

    function handleDeleteClose(){
        setConfirmDelete(false);
    }

    function deleteToDo(){
        dispatch({type: "delete", payload: dialogToDo})
        handleDeleteClose();
        showHideToast("تم حذف المهمة");
    }



    function showEditConfirm(todo){
        setDialogToDo(todo);
        setConfirmEdit(true);
    }

    function handleEditClose(){
        setConfirmEdit(false);
    }



    function editToDo(){
        dispatch({
            type: "edit",
            payload: {
                id: dialogToDo.id,
                title: editedToDO.title,
                details: editedToDO.details
            }
        });
        handleEditClose();
        showHideToast("تم تعديل المهمة");
    }


    const completedToDos = useMemo(() => {return toDos.filter((t) => { return t.isCompleted});}, [toDos]);

    const notcompletedToDos = useMemo(() => {return toDos.filter((t) => { return !t.isCompleted});}, [toDos]);
    
    let toDoItem = toDos.map((t)=>{
            return <ToDo key={t.id} todo={t} dispatch={dispatch} confirmDeleteButton={showDeleteConfirm} confirmEditButton={showEditConfirm}/>
        })
    
    if(displayToDoType === "completed"){
        toDoItem = completedToDos.map((t)=>{
            return <ToDo key={t.id} todo={t} dispatch={dispatch} confirmDeleteButton={showDeleteConfirm} confirmEditButton={showEditConfirm}/>
        })
    }else if(displayToDoType === "nonCompleted"){
        toDoItem = notcompletedToDos.map((t)=>{
            return <ToDo key={t.id} todo={t} dispatch={dispatch} confirmDeleteButton={showDeleteConfirm} confirmEditButton={showEditConfirm}/>
        })
    }else{
        toDoItem = toDos.map((t)=>{
            return <ToDo key={t.id} todo={t} dispatch={dispatch} confirmDeleteButton={showDeleteConfirm} confirmEditButton={showEditConfirm}/>
        })
    }

    return (
    <>
            {/* ==== Delete Dialog ==== */}
            <Dialog
                style={{direction: "rtl"}}
                open={confirmDelete}
                onClose={handleDeleteClose}
                aria-labelledby="alert-dialog-title"
                aria-describedby="alert-dialog-description"
            >
                <DialogTitle id="alert-dialog-title">
                    هل أنت متأكد من حذف هذه المهمة؟
                </DialogTitle>

                <DialogContent>
                    <DialogContentText id="alert-dialog-description">
                        لا يمكن التراجع عن هذا الإجراء.
                    </DialogContentText>
                </DialogContent>

                <DialogActions>
                    <Button onClick={deleteToDo} >موافق</Button>
                    <Button autoFocus onClick={handleDeleteClose}>الغاء</Button>
                </DialogActions>
            </Dialog>
            {/* ==== Delete Dialog ==== */}


            {/* ==== edit Dialog ==== */}
            <Dialog
                style={{direction: "rtl"}}
                open={confirmEdit}
                onClose={handleEditClose}
                aria-labelledby="alert-dialog-title"
                aria-describedby="alert-dialog-description"
            >
                <DialogTitle>تعديل المهمة</DialogTitle>
                <DialogContent> 
                    <TextField
                    autoFocus
                    margin="dense"
                    id="name"
                    label="عنوان المهمة"
                    type="text"
                    fullWidth
                    variant="standard"
                    value={editedToDO.title}
                    onChange={(e) => setEDitedToDo({...editedToDO, title: e.target.value})}
                    />

                    <TextField
                    margin="dense"
                    id="name"
                    label="تفاصيل المهمة"
                    type="text"
                    fullWidth
                    variant="standard"
                    value={editedToDO.details}
                    onChange={(e) => setEDitedToDo({...editedToDO, details: e.target.value})}
                    />
                </DialogContent>
                <DialogActions>
                    <Button onClick={editToDo} >تعديل</Button>
                    <Button autoFocus onClick={handleEditClose}>الغاء</Button>
                </DialogActions>
            </Dialog>
            {/* ==== edit Dialog ==== */}

                    <Container maxWidth="sm">
            <Card sx={{ minWidth: 275}} style={{maxHeight: "80vh", overflowY:"scroll"}}>
                <CardContent>
                    <Typography gutterBottom variant="h1" sx={{ color: 'text.primary', fontWeight: "bold"}}>مهامي</Typography>
                    <hr />
                    <ToggleButtonGroup
                        value={displayToDoType}
                        exclusive
                        onChange={changeDisplayType}
                        aria-label="text alignment"
                        style={{ direction: "ltr"}}
                        color='primary'
                        >
                        <ToggleButton value="nonCompleted">الغير منجز</ToggleButton>
                        <ToggleButton value="completed" >المنجز</ToggleButton>
                        <ToggleButton value="all">الكل</ToggleButton>
                    </ToggleButtonGroup>

                    {toDoItem}
                    
                    <Grid container spacing={2} style={{marginTop: "10px"}}>
                        <Grid size={8}> 
                            <TextField value={title} onChange={(e)=>setTitle(e.target.value)} id="outlined-basic" label="عنوان المهمة" variant='outlined' style={{width: "100%"}}/>
                        </Grid>
                        <Grid size={4} display="flex" justifyContent="space-around" alignItems="center">
                            <Button variant='contained' style={{width: "100%", height: "100%"}} disabled={title.length === 0} onClick={handleAddClick}>اضافة</Button>
                        </Grid>
                    </Grid>
                </CardContent>

            </Card>
        </Container>
    </>


    );
}