import { v4 as uuid } from 'uuid';



export default function reducer(currentToDo, action){
    switch(action.type){
        case "add" :{
            const newToDo = {
                id: uuid(),
                title: action.payload.title,
                details: "تفاصيل المهمة",
                isCompleted: false,
            }

            const updatedList = [...currentToDo, newToDo]

            localStorage.setItem("todolist", JSON.stringify(updatedList))

            return updatedList;

        }

        case "delete" :{
            const updatedList = currentToDo.filter((t) => t.id !== action.payload.id);

            localStorage.setItem("todolist", JSON.stringify(updatedList));

            return updatedList;
        }

        case "edit" :{
                const updatedList =  currentToDo.map((t) =>
                t.id === action.payload.id
                ? { ...t, title: action.payload.title, details: action.payload.details }
                : t);
                localStorage.setItem("todolist", JSON.stringify(updatedList));
                return updatedList;
        }

        case "get" :{

        const storedList = localStorage.getItem("todolist");
        return(storedList ? JSON.parse(storedList) : []);
        }

        case "done" :{
            const updatedList = currentToDo.map((t) => {
            if(t.id === action.payload.id){
                const updatetodo={...t, isCompleted: !t.isCompleted}
                return updatetodo;
            }
            return t;});

            localStorage.setItem("todolist", JSON.stringify(updatedList));

            return updatedList;
        }

        default:{
            throw Error("unkown")
        }
    }


}