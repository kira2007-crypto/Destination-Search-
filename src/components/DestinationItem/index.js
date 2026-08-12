const DestinationItem = props => {
  const {userDetailedList} = props
  const {id, name, imgUrl} = userDetailedList

  return (
    <li>
      <img src={imgUrl} alt="profile-pic" className="profile-section" />
      <p className="destination-name"> {name}</p>
    </li>
  )
}

export default DestinationItem
