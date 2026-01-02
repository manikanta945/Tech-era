import './App.css'
import {Route, Switch, Redirect} from 'react-router-dom'

import Home from './components/Home'
import Courses from './components/Courses'
import Header from './components/Header'
import NotFound from './components/NotFound'
// Replace your code here

const App = () => (
  <>
    <Header />
    <Switch>
      <Route exact path="/" component={Home} />
      <Route path="/courses/:id" component={Courses} />
      <Route path="/bad-path" component={NotFound} />
      <Redirect to="bad-path" />
    </Switch>
  </>
)

export default App
