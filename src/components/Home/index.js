import './index.css'

import {Component} from 'react'
import Loader from 'react-loader-spinner'
import {Link} from 'react-router-dom'

const activeViewList = {
  initial: 'INITIAL',
  failure: 'FAILURE',
  success: 'SUCCESS',
  loading: 'LOADING',
}

class Home extends Component {
  state = {techEraList: [], activeView: activeViewList.initial}

  componentDidMount() {
    this.getComponent()
  }

  getComponent = async () => {
    this.setState({activeView: activeViewList.loading})
    const option = {
      method: 'GET',
    }
    const url = 'https://apis.ccbp.in/te/courses'
    const response = await fetch(url, option)
    if (response.ok) {
      const data = await response.json()
      const newData = data.courses.map(each => ({
        id: each.id,
        logoUrl: each.logo_url,
        name: each.name,
      }))
      this.setState({techEraList: newData, activeView: activeViewList.success})
    } else {
      this.setState({activeView: activeViewList.failure})
    }
  }

  render() {
    const {techEraList, activeView} = this.state

    switch (activeView) {
      case activeViewList.initial:
        return <div>hi</div>
      case activeViewList.failure:
        return (
          <div className="flex2">
            <img
              src="https://assets.ccbp.in/frontend/react-js/tech-era/failure-img.png"
              alt="failure view"
            />
            <h1>Oops! Something Went Wrong</h1>
            <p>We cannot seem to find the page you are looking for </p>
            <button
              className="blue-white"
              type="button"
              onClick={() => this.getComponent()}
            >
              Retry
            </button>
          </div>
        )
      case activeViewList.loading:
        return (
          <div className="flex1" data-testid="loader">
            <Loader type="TailSpin" />
          </div>
        )
      case activeViewList.success:
        return (
          <div>
            <h1>Courses</h1>
            <ul>
              {techEraList.map(each => (
                <li key={each.id}>
                  <Link to={`/courses/${each.id}`} className="flex">
                    <img src={each.logoUrl} className="img" alt={each.name} />
                    <p>{each.name}</p>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        )
      default:
        return null
    }
  }
}

export default Home
