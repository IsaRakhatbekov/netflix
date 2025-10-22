const FavoriteButton = () => {
	// const [isFavorite, setIsFavorite] = useState(false)
	// log
	return (
		<button>
			{/* <button onClick={() => setIsFavorite(!isFavorite)}> */}
			{isFavorite ? 'BEST' : ''}
		</button>
	)
}

export default FavoriteButton
