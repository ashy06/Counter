import react, {Component} from "react";
class ClassCounter extends Component {
    constructor(){
        super();
        this.state = {
            count: 0
        };
    }
    incCount(){
        this.setState({
            count: this.state.count + 1
        })
    }
    decCount(){
        if(this.state.count > 0) {
            this.setState({
                count: this.state.count - 1
            })
        }
    }
    render() {
        return(
            <div className={this.props.className}>
                <h3>Class Counter</h3>
                <div className='App-content'>
                    <button onClick = {() => this.decCount()}>-</button>
                    <p>{this.state.count}</p>
                    <button onClick = {() => this.incCount()}>+</button>
                </div>
            </div>
        )
    }
};

export default ClassCounter;