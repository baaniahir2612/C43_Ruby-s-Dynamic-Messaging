import React,{Component} from 'react';
import './App.css';

class LifeCycleDemo extends Component{
  constructor(props){
    super(props);
    this.state={
      messages:[],
      currentIndex:0
    };
  } 

  componentDidMount(){
    const messages = ["Hello!","Welcome to myPage","Lets have fun learning"];
    this.setState({messages});
    this.timerID = setInterval(()=>{
      this.setState(prevState =>({
        currentIndex:(prevState.currentIndex+1)%messages.length
      }));
    },4000);//change message every 3seconds
  }

  componentWillUnmount(){
    clearInterval(this.timerID);
    console.log('Component Unmounted');
  }

  render(){
    const {messages,currentIndex}=this.state;
    return(
      <div className="container">
          <div className='message'>{messages[currentIndex]}</div>
      </div>
    );
  }
}

export default LifeCycleDemo;