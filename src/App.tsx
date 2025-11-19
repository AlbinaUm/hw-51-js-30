import './App.css'
import { Component } from "react";
import Count from "./components/Count/Count.tsx";

interface State {
    count: number;
}

// <any, any> => <P(props) = {}, S(state) = {}>
class App extends Component<unknown, State>{
    // const [count, setCount] = useState<number>(0);

    state: State = {
        count: 0,
    }

    addOneToCount  = () => {
        this.setState({count: this.state.count + 1});
        console.log(this.state);
    }

    render() {
        return (
            <>
                <button type="button" onClick={this.addOneToCount}>Добавить +1 к счетчику</button>
                <Count count={this.state.count}>
                    Дочерний элемент (children)
                </Count>
            </>
        )
    }
}

export default App
