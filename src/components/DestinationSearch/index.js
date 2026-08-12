import {Component} from 'react'
import './index.css'
import DestinationItem from '../DestinationItem'

class DestinationSearch extends Component {
  state = {searchInput: ''}

  onChangeSearchInput = event => {
    this.setState({searchInput: event.target.value})
  }

  render() {
    const {searchInput} = this.state
    const {destinationsList} = this.props

    const searchResult = destinationsList.filter(each =>
      each.name.includes(searchInput),
    )

    return (
      <div className="bg">
        <h1 className="heading"> Destination Search</h1>
        <input type="search" onChange={this.onChangeSearchInput} />
        <div>
          <ul>
            {searchResult.map(each => (
              <DestinationItem userDetailedList={each} key={each.id} />
            ))}
          </ul>
        </div>
      </div>
    )
  }
}

export default DestinationSearch
