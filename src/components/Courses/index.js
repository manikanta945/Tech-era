import './index.css'

import {Component} from 'react'

import Loader from 'react-loader-spinner'

const activeViewList = {
  initial: 'INITIAL',
  failure: 'FAILURE',
  success: 'SUCCESS',
  loading: 'LOADING',
}

class Courses extends Component {
  state = {coursesList: [], isLoading: true, activeView: activeViewList.initial}

  componentDidMount() {
    this.getMountData()
  }

  getMountData = async () => {
    this.setState({activeView: activeViewList.loading})
    const {match} = this.props
    const {params} = match
    const {id} = params
    const url = `https://apis.ccbp.in/te/courses/${id}`
    const option = {
      method: 'GET',
    }
    const responce = await fetch(url, option)

    if (responce.ok) {
      const data = await responce.json()
      const newData = {
        id: data.course_details.id,
        name: data.course_details.name,
        description: data.course_details.description,
        imageUrl: data.course_details.image_url,
      }
      this.setState({coursesList: newData, activeView: activeViewList.success})
    } else {
      this.setState({activeView: activeViewList.failure})
    }
  }

  render() {
    const {coursesList, activeView} = this.state
    const {description, id, imageUrl, name} = coursesList

    switch (activeView) {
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
              onClick={() => this.getMountData()}
            >
              Retry
            </button>
          </div>
        )
      case activeViewList.success:
        return (
          <div key={id} className="courseDiv">
            <img src={imageUrl} alt={name} className="img1" />
            <div className="anotherSide">
              <h1>{name}</h1>
              <p>{description}</p>
            </div>
          </div>
        )
      case activeViewList.initial:
        return (
          <div>
            <h1>initial</h1>
          </div>
        )
      case activeViewList.loading:
        return (
          <div className="flex1" data-testid="loader">
            <Loader type="TailSpin" />
          </div>
        )
      default:
        return null
    }
  }
}

export default Courses
