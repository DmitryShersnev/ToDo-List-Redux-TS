import { useDispatch } from "react-redux";
import { clearDoneTasks } from "./redux/actions/tasksActions";

type PropsType = {
  countOfActive: number;
};

const Cleaning: React.FC<PropsType> = ({ countOfActive }) => {
  const dispatch = useDispatch();
  return (
    <div className="cleaning">
      <p>Осталось дел: {countOfActive} </p>
      <button onClick={() => dispatch(clearDoneTasks())}>
        Удалить выполненные
      </button>
    </div>
  );
};
export default Cleaning;
