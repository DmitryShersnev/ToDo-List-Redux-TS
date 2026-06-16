import { useDispatch } from "react-redux";
import { useAppSelector } from "./hooks/hooks";
import type { ChangeEvent } from "react";
import { inputError, inputNotError } from "./redux/actions/inputErrorActions";
import { change } from "./redux/actions/inputTextActions";
import { add } from "./redux/actions/tasksActions";

const InputTask = () => {
  const { inputText } = useAppSelector((store) => store.inputText);
  const { error } = useAppSelector((store) => store.inputError);

  const dispatch = useDispatch();
  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    dispatch(change(e.target.value));
  };

  const handleClick = () => {
    if (inputText.length === 0 || inputText.trim() === "") {
      dispatch(inputError());
    } else {
      dispatch(add(inputText));
      dispatch(inputNotError());
    }
  };
  return (
    <>
      <input value={inputText} onChange={handleChange} />
      <button onClick={handleClick}>Добавить</button>
      <br />
      {error && (
        <p style={{ color: "red" }}>
          Строка не должна быть пустой или состоять только из пробелов
        </p>
      )}
    </>
  );
};

export default InputTask;
