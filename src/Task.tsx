import { useRef, useEffect } from "react";
import { useDispatch } from "react-redux";
import { useAppSelector } from "./hooks/hooks";
import { startEdit, stopEdit } from "./redux/actions/editActions";
import { initEditText, changeEditText } from "./redux/actions/editTextAction";
import { setError, clearError } from "./redux/actions/taskErrorActions";
import {
  addNewTask,
  changeCheckbox,
  deleteTask,
} from "./redux/actions/tasksActions";
import type { KeyboardEvent } from "react";

type ItemType = {
  id: number | string;
  title: string;
  isDone: boolean;
};

type PropsType = {
  item: ItemType;
};

const Task: React.FC<PropsType> = ({ item }) => {
  const inputRef = useRef<HTMLDivElement>(null);

  const { errorTaskId } = useAppSelector((store) => store.errorTaskId);
  const { editTaskId } = useAppSelector((store) => store.editTaskId);
  const { editText } = useAppSelector((store) => store.editText);

  const isEdit = editTaskId === item.id;
  const showError = errorTaskId === item.id;

  const dispatch = useDispatch();

  useEffect(() => {
    if (isEdit) {
      dispatch(initEditText(item.title));
      dispatch(clearError());
    }
  }, [isEdit, item.title, dispatch]);

  useEffect(() => {
    if (!isEdit) return;
    const handleClickOutside = (event: MouseEvent) => {
      if (
        inputRef.current &&
        !inputRef.current.contains(event.target as Node)
      ) {
        dispatch(stopEdit());
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isEdit, dispatch]);

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      if (editText.trim() !== "") {
        dispatch(addNewTask({ id: item.id.toString(), title: editText }));
        dispatch(stopEdit());
        dispatch(clearError());
      } else {
        dispatch(setError(item.id.toString()));
      }
    }
    if (e.key === "Escape") {
      dispatch(stopEdit());
    }
  };

  const handleClick = () => {
    if (editText.trim() !== "") {
      dispatch(addNewTask({ id: item.id.toString(), title: editText }));
      dispatch(stopEdit());
      dispatch(clearError());
    } else {
      dispatch(setError(item.id.toString()));
    }
  };

  return (
    <>
      <div className="task">
        <input
          type="checkbox"
          checked={item.isDone}
          onChange={() => dispatch(changeCheckbox(item.id))}
        />
        {isEdit ? (
          <>
            <div ref={inputRef}>
              <input
                value={editText}
                onChange={(e) => dispatch(changeEditText(e.target.value))}
                onKeyDown={handleKeyDown}
              />{" "}
              <button onClick={handleClick}>💾</button>
            </div>
          </>
        ) : (
          <>
            <p className={item.isDone ? "checked" : ""}>{item.title}</p>
            <button
              onClick={() => {
                dispatch(startEdit(item.id.toString()));
              }}
            >
              🖊️
            </button>
          </>
        )}

        <button onClick={() => dispatch(deleteTask(item.id.toString()))}>
          ❌
        </button>
      </div>
      {showError && (
        <p style={{ color: "red" }}>
          Строка не должна быть пустой или состоять только из пробелов
        </p>
      )}
    </>
  );
};

export default Task;
