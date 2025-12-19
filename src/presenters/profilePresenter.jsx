import { observer } from "mobx-react-lite";
import StatisticsView from "../views/statisticsView.jsx";
import { generateHistorySummary } from "../utils/workoutUtil";
import { useNavigate } from "react-router-dom";

export const ProfilePresenter = observer(function ProfileRender(props) {
    const firebase = props.model.firebase;
    const userId = firebase.currentUserId;
    const userWorkouts = firebase.userWorkouts;
    const isLoading = firebase.loading;
    const error = firebase.error;
    const historySummary = generateHistorySummary(userWorkouts);
    const navigate = useNavigate();

    function goToHistoryACB() {
        navigate("/history");
    }   

      return (
        <StatisticsView
          userId={userId}
          isLoading={isLoading}
          error={error}
          historySummary={historySummary}
          onGoToHistory={goToHistoryACB}
        />
      );


});
export default ProfilePresenter;