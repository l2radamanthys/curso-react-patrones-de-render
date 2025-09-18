import { CompleteIcon } from "../TodoIcon/CompleteIcon";
import { DeleteIcon } from "../TodoIcon/DeleteIcon";
import { EditIcon } from "../TodoIcon/EditIcon";
import "./TodoItem.css";

function TodoItem(props) {
  return (
    <li className="TodoItem">
      <p className={`TodoItem-p ${props.completed && "TodoItem-p--complete"}`}>
        {props.text}
      </p>

      <EditIcon onEdit={props.onEdit} />
      <CompleteIcon completed={props.completed} onComplete={props.onComplete} />
      <DeleteIcon onDelete={props.onDelete} />
    </li>
  );
}

export { TodoItem };
