const MovieCard = ({ image, rating }) => {
	return (
		<div>
			<div>IMDb rating: {rating}</div>
			<img src={image} alt='#' />
		</div>
	)
}

export default MovieCard
