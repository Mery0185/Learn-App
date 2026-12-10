
import { Component } from 'react';
import './App.css';

class WhoAmI extends Component {
  constructor(props) {
    super(props);
    this.state = {
      years: 27,
      text: "Send"
    }
  }

  nextYear = () => {
    console.log("Hallo");
    this.setState(state => ({
      years: state.years + 1
    })) 
  }

  render() {
    const {name, surname, link} = this.props;
    return (
      <div>
        
        <h2>My name is {name}, 
          my surname is {surname}, 
          my age {this.state.years} 
          </h2>
          <button onClick={this.nextYear}>{this.state.text}</button>
          <a href={link}>My profile</a>
      </div>
    )
  }

}
export default function App() {
  return (
    <div className="App">
    <WhoAmI name= "John" surname="Smith" link="instagram.com"/>
    <WhoAmI name= "Josh" surname="Black" link="instagram.com"/>
    <WhoAmI name= "Bohn" surname="Doll" link="instagram.com"/>
    </div>
  );
}


