const DateText = ({date}) => {
	return (
		<p>
			{date.toLocaleDateString("vi-VN")}
		</p>
	);
}

export default DateText;
