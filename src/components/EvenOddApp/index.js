import {Component} from 'react'

import './index.css'

class EvenOddApp extends Component {
  state = {count: 0}

  increment = () => {
    const randomNumber = Math.floor(Math.random() * 101)
    this.setState(prev => ({count: prev.count + randomNumber}))
  }

  render() {
    const {count} = this.state

    return (
      <div className="conatiner">
        <h1>Count {count}</h1>
        <p>Count is {count % 2 === 0 ? 'Even' : 'Odd'}</p>
        <button onClick={this.increment} type="button">
          Increment
        </button>
        <p>*Increase By Random Number Between 0 to 100</p>
      </div>
    )
  }
}

export default EvenOddApp
