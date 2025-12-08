//ReactRoot.jsx
//Appens rot-komponent, Views och presenters får data från denna komponent
import { observer } from "mobx-react-lite";

export  const ReactRoot = observer(
    function ReactRoot(props){
        const model = props.model;
        return (
            <div>
                <h1>Plan & Pump</h1>
            </div>
        )
    }
)